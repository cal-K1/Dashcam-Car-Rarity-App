"""User Authentication Models and Logic"""
import hashlib
import secrets
from datetime import datetime, timedelta
from typing import Optional

class User:
    """User model for authentication"""
    def __init__(self, username: str, email: str, password_hash: str):
        self.username = username
        self.email = email
        self.password_hash = password_hash
        self.created_at = datetime.now()
    
    def hash_password(self, raw_password: str) -> str:
        return hashlib.sha256((raw_password + secrets.token_hex(8)).encode()).hexdigest()
    
    @classmethod
    def from_credentials(cls, username: str, email: str, raw_password: str) -> User:
        return cls(username, email, cls.hash_password(raw_password))
    
    def verify_password(self, raw_password: str) -> bool:
        return self.password_hash == self.hash_password(raw_password)


class UserManager:
    def __init__(self):
        self.users = {}
        self.tokens = {}
    
    async def register(self, username: str, email: str, password: str) -> dict:
        """Register a new user"""
        if username in self.users:
            return {"success": False, "error": "Username already exists"}
        if email.lower() in [u.email.lower() for u in self.users.values()]:
            return {"success": False, "error": "Email already registered"}
        
        user = User.from_credentials(username, email, password)
        self.users[username] = user
        
        token = secrets.token_urlsafe(32)
        expiry = datetime.now() + timedelta(days=7)
        self.tokens[token] = {
            "username": username,
            "expires": expiry.isoformat()
        }
        
        return {
            "success": True,
            "message": "User registered successfully",
            "token": token,
            "username": username
        }
    
    async def login(self, username: str, password: str) -> dict:
        """Login user and get token"""
        if username not in self.users:
            return {"success": False, "error": "Invalid credentials"}
        
        user = self.users[username]
        if not user.verify_password(password):
            return {"success": False, "error": "Invalid password"}
        
        token = secrets.token_urlsafe(32)
        expiry = datetime.now() + timedelta(days=7)
        self.tokens[token] = {
            "username": username,
            "expires": expiry.isoformat()
        }
        
        return {
            "success": True,
            "token": token,
            "username": username,
            "expires": expiry.isoformat()
        }
    
    async def verify_token(self, token: str) -> Optional[dict]:
        """Verify JWT-like token"""
        if token not in self.tokens:
            return None
        
        data = self.tokens[token]
        expiry = datetime.fromisoformat(data["expires"])
        
        if datetime.now() > expiry:
            del self.tokens[token]
            return None
        
        return {"username": data["username"], "token": token}


user_manager = UserManager()
