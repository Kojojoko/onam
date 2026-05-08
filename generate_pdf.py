
import markdown
from xhtml2pdf import pisa
import os

# Paths
INPUT_MD_PATH = r"c:\Users\Kumaresa pandiyan\.gemini\antigravity\brain\fbaa1585-fa84-46fe-a985-0950ebdcff52\project_architecture_guide.md"
OUTPUT_PDF_PATH = "Onam_Saree_Project_Guide.pdf"

# Styles for the PDF
CSS = """
<style>
    @page {
        size: letter;
        margin: 2cm;
    }
    body {
        font-family: Helvetica, sans-serif;
        font-size: 12pt;
        line-height: 1.5;
        color: #333;
    }
    h1 {
        color: #e91e63; /* Pink-600 like the app */
        font-size: 24pt;
        border-bottom: 2px solid #e91e63;
        padding-bottom: 10px;
        margin-top: 30px;
    }
    h2 {
        color: #880e4f;
        font-size: 18pt;
        margin-top: 20px;
        background-color: #fce4ec;
        padding: 5px 10px;
        border-radius: 5px;
    }
    h3 {
        color: #c2185b;
        font-size: 14pt;
        margin-top: 15px;
    }
    pre {
        background-color: #f5f5f5;
        border: 1px solid #ddd;
        padding: 10px;
        font-family: Courier, monospace;
        font-size: 10pt;
        white-space: pre-wrap;
    }
    code {
        font-family: Courier, monospace;
        background-color: #f5f5f5;
        padding: 2px 4px;
    }
    table {
        width: 100%;
        border-collapse: collapse;
        margin-top: 10px;
    }
    th, td {
        border: 1px solid #ddd;
        padding: 8px;
        text-align: left;
    }
    th {
        background-color: #f8bbd0;
        color: #880e4f;
    }
    .diagram-note {
        font-style: italic;
        color: #666;
        font-size: 10pt;
        background-color: #eff;
        padding: 5px;
        border-left: 3px solid #00bcd4;
    }
</style>
"""

def convert_md_to_pdf(source_path, output_path):
    # 1. Read Markdown
    try:
        with open(source_path, "r", encoding="utf-8") as f:
            text = f.read()
    except FileNotFoundError:
        print(f"Error: Could not find file at {source_path}")
        return

    # 2. Convert to HTML
    # We use 'extra' extension for tables and fenced code blocks
    html_content = markdown.markdown(text, extensions=['extra', 'codehilite'])

    # Add Diagram Note
    # Since we can't render mermaid graphs in static PDF easily with this method, 
    # we add a note explaining they are code blocks representation.
    html_content = html_content.replace(
        '<code class="language-mermaid">', 
        '<div class="diagram-note">Diagram Source Code (Visualize in Mermaid Live Editor):</div><code class="language-mermaid">'
    )

    # 3. Combine with CSS
    full_html = f"<html><head>{CSS}</head><body>{html_content}</body></html>"

    # 4. Generate PDF
    with open(output_path, "wb") as f_out:
        pisa_status = pisa.CreatePDF(full_html, dest=f_out)

    if pisa_status.err:
        print("Error generating PDF")
    else:
        print(f"Successfully created PDF at: {os.path.abspath(output_path)}")

if __name__ == "__main__":
    convert_md_to_pdf(INPUT_MD_PATH, OUTPUT_PDF_PATH)
