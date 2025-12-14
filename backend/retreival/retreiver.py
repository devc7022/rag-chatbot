import numpy as np

def retreive_similar(query_embedding, index, k=5):
    D, I = index.search(np.array([query_embedding]).astype("float32"), k)
    return I[0]