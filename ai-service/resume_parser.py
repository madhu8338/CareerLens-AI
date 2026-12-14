import pymupdf


def extract_text_from_pdf(file_content):

    text = []

    with pymupdf.open(
        stream=file_content,
        filetype="pdf"
    ) as document:

        if document.needs_pass:
            raise ValueError("Password-protected PDF")

        if len(document) > 30:
            raise ValueError("PDF has too many pages")

        for page in document:
            text.append(page.get_text())

    return "\n".join(text).strip()