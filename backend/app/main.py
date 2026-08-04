from fastapi import FastAPI
app = FastAPI(title = "ReadySetHire API", description = "API for ReadySetHire platform", version = "1.0.0")
app.get('/')
def root():
    return {"message": "ReadySetHire API is running!"}