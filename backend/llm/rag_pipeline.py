import google.generativeai as genai

def build_promt(query, docs):
    context = "\n\n".join(docs)
    return f"""
You are a helpful assistant providing information based on the context.

Context:
{context}

Question: {query}

Answer:
"""


genai.configure(api_key="AIzaSyBxgS3cCB_8np0Z_xJyoRD3HMcWj1Djnl4")

def get_response(prompt):
    model = genai.GenerativeModel("gemini-2.5-flash-lite")  
    response = model.generate_content(prompt)
    return response.text
