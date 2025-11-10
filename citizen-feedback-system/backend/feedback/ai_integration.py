from transformers import pipeline

def analyze_sentiment(text):
    """
    Analyzes the sentiment of a given text using a pre-trained model.
    """
    try:
        sentiment_pipeline = pipeline("sentiment-analysis", model="distilbert-base-uncased-finetuned-sst-2-english")
        result = sentiment_pipeline(text)
        return result[0]['label'], result[0]['score']
    except Exception as e:
        print(f"An error occurred during sentiment analysis: {e}")
        return None, None
