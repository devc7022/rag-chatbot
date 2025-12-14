from app.ingestion.loader import load_pdf
from app.ingestion.chunker import chunk_text
from app.embeddings.embedder import get_embeddings
from app.vectordb.store import create_faiss_index
from app.retreival.retreiver import retreive_similar
from app.llm.rag_pipeline import build_promt, get_response


text = load_pdf("data/Text-to-PDF-JZ9.pdf")
text1=load_pdf("data/sellmydreams.pdf")
chunks = chunk_text(text1)
embeddings = get_embeddings(chunks)
index = create_faiss_index(embeddings)


while True:
    query = input("\nAsk your question (or type 'exit' to quit): ")

    if query.lower() == "exit":
        print("Goodbye!")
        break

    
    query_embedding = get_embeddings([query])[0]

    
    indices = retreive_similar(query_embedding, index)
    top_chunks = [chunks[i] for i in indices]

    
    prompt = build_promt(query, top_chunks)

    
    response = get_response(prompt)

    print("\n🔹 Response:\n", response)
