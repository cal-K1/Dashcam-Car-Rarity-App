from setuptools import setup, find_packages
setup(
    name="uk-card-rarity-backend",
    version="1.0.0",
    packages=find_packages(),
    install_requires=["opencv-python-headless", "pytesseract", "easyocr", "google-cloud-vision"]
)
