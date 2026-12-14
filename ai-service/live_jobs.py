
import os
import time
import logging
import requests

from threading import Lock
from fastapi import HTTPException


logger = logging.getLogger(__name__)


# Adzuna API configuration

ADZUNA_BASE_URL = "https://api.adzuna.com/v1/api/jobs"

COUNTRY = "in"

RESULTS_PER_PAGE = 5


# Cache configuration

CACHE_DURATION = 300

MAX_CACHE_ENTRIES = 100

job_cache = {}

cache_lock = Lock()


# Check API configuration

def get_live_jobs_status():

    app_id = os.getenv("ADZUNA_APP_ID", "").strip()

    app_key = os.getenv("ADZUNA_APP_KEY", "").strip()

    return {
        "provider": "Adzuna",
        "configured": bool(app_id and app_key),
        "country": "India",
        "cache_enabled": True,
        "results_per_page": RESULTS_PER_PAGE
    }


# Retrieve cached search results

def get_cached_jobs(cache_key):

    with cache_lock:

        cached = job_cache.get(cache_key)

        if cached is None:
            return None

        if time.monotonic() - cached["timestamp"] < CACHE_DURATION:

            return cached["data"]

        del job_cache[cache_key]

        return None


# Store successful search results

def save_cached_jobs(cache_key, data):

    with cache_lock:

        if len(job_cache) >= MAX_CACHE_ENTRIES:

            oldest_key = min(
                job_cache,
                key=lambda key: job_cache[key]["timestamp"]
            )

            del job_cache[oldest_key]

        job_cache[cache_key] = {
            "timestamp": time.monotonic(),
            "data": data
        }


# Search real job vacancies

def search_live_jobs(
    keyword,
    location="",
    job_type="all",
    page=1
):

    app_id = os.getenv("ADZUNA_APP_ID", "").strip()

    app_key = os.getenv("ADZUNA_APP_KEY", "").strip()

    if not app_id or not app_key:

        raise HTTPException(
            status_code=503,
            detail="Adzuna API credentials are not configured."
        )

    keyword = keyword.strip()

    location = location.strip()

    job_type = job_type.strip().lower()


    # Validate search inputs

    if not keyword:

        raise HTTPException(
            status_code=400,
            detail="Please enter a job title or skill."
        )

    if len(keyword) > 100 or len(location) > 100:

        raise HTTPException(
            status_code=400,
            detail="Search input is too long."
        )

    if page < 1 or page > 20:

        raise HTTPException(
            status_code=400,
            detail="Page must be between 1 and 20."
        )

    allowed_types = [
        "all",
        "full_time",
        "part_time",
        "internship",
        "remote"
    ]

    if job_type not in allowed_types:

        raise HTTPException(
            status_code=400,
            detail="Invalid job type."
        )


    # Generate cache key

    cache_key = (
        keyword.lower(),
        location.lower(),
        job_type,
        page
    )

    cached_result = get_cached_jobs(cache_key)

    if cached_result is not None:

        logger.info("Returning cached job search results.")

        return {
            **cached_result,
            "cached": True
        }


    # Apply keyword-based filters

    search_keyword = keyword

    if job_type == "internship":

        search_keyword += " internship"

    elif job_type == "remote":

        search_keyword += " remote"


    # Construct Adzuna API request

    url = (
        f"{ADZUNA_BASE_URL}/"
        f"{COUNTRY}/search/{page}"
    )

    params = {
        "app_id": app_id,
        "app_key": app_key,
        "results_per_page": RESULTS_PER_PAGE,
        "what": search_keyword
    }

    if location:

        params["where"] = location

    if job_type == "full_time":

        params["full_time"] = 1

    elif job_type == "part_time":

        params["part_time"] = 1


    # Send API request

    try:

        logger.info("Sending Adzuna job search request.")

        response = requests.get(
            url,
            params=params,
            headers={
                "Accept": "application/json"
            },
            timeout=(10, 30),
            allow_redirects=False
        )

        logger.info(
            "Adzuna HTTP status: %s",
            response.status_code
        )


        # Handle authentication errors

        if response.status_code in (401, 403):

            raise HTTPException(
                status_code=503,
                detail="Adzuna rejected the credentials or API access."
            )


        # Handle API usage limits

        if response.status_code == 429:

            raise HTTPException(
                status_code=429,
                detail="Adzuna API usage limit reached."
            )


        # Handle provider errors

        if response.status_code != 200:

            raise HTTPException(
                status_code=502,
                detail=(
                    "Job provider returned HTTP status "
                    f"{response.status_code}."
                )
            )


        # Convert response to JSON

        try:

            data = response.json()

        except ValueError:

            raise HTTPException(
                status_code=502,
                detail="Invalid response received from Adzuna."
            )

        if (
            not isinstance(data, dict)
            or not isinstance(data.get("results"), list)
        ):

            raise HTTPException(
                status_code=502,
                detail="Unexpected job data format."
            )


        # Prepare successful response

        result = {
            "status": "success",
            "provider": "Adzuna",
            "keyword": keyword,
            "location": location,
            "job_type": job_type,
            "page": page,
            "results_per_page": RESULTS_PER_PAGE,
            "count": data.get("count", 0),
            "results": data["results"],
            "cached": False
        }


        # Cache successful results

        save_cached_jobs(cache_key, result)

        logger.info(
            "Job search successful. Results returned: %s",
            len(result["results"])
        )

        return result


    except requests.exceptions.Timeout:

        logger.warning("Adzuna request timed out.")

        raise HTTPException(
            status_code=504,
            detail="The job provider took too long to respond."
        )


    except requests.exceptions.ConnectionError:

        logger.warning("Adzuna connection failed.")

        raise HTTPException(
            status_code=503,
            detail="Unable to connect to the job provider."
        )


    except requests.exceptions.RequestException:

        logger.warning("Adzuna request failed.")

        raise HTTPException(
            status_code=502,
            detail="Unable to retrieve job listings."
        )
