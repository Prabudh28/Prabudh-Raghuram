#!/usr/bin/env python3

import requests
import os
import sys
import json
from datetime import datetime

class PortfolioAPITester:
    def __init__(self):
        self.base_url = "https://fintech-hub-184.preview.emergentagent.com/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []
        self.admin_token = None

    def log_result(self, test_name, success, details=""):
        """Log test result"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            print(f"✅ {test_name} - PASSED")
        else:
            self.failed_tests.append({"test": test_name, "details": details})
            print(f"❌ {test_name} - FAILED: {details}")

    def test_api_root(self):
        """Test API root endpoint"""
        try:
            response = requests.get(f"{self.base_url}/", timeout=10)
            if response.status_code == 200:
                data = response.json()
                if "Prabudh Raghuram Portfolio API" in data.get("message", ""):
                    self.log_result("API Root", True)
                    return True
                else:
                    self.log_result("API Root", False, f"Unexpected message: {data}")
            else:
                self.log_result("API Root", False, f"Status {response.status_code}")
        except Exception as e:
            self.log_result("API Root", False, f"Request failed: {str(e)}")
        return False

    def test_contact_post(self):
        """Test contact form submission"""
        test_data = {
            "name": "Test User",
            "email": "test@example.com", 
            "message": "This is a test message from automated testing"
        }
        
        try:
            response = requests.post(
                f"{self.base_url}/contact",
                json=test_data,
                headers={"Content-Type": "application/json"},
                timeout=10
            )
            
            if response.status_code == 200:
                data = response.json()
                if data.get("status") == "success" and "id" in data:
                    self.log_result("Contact POST", True)
                    return data.get("id")
                else:
                    self.log_result("Contact POST", False, f"Invalid response: {data}")
            else:
                self.log_result("Contact POST", False, f"Status {response.status_code}: {response.text}")
        except Exception as e:
            self.log_result("Contact POST", False, f"Request failed: {str(e)}")
        return None

    def test_contact_get(self):
        """Test contact messages retrieval"""
        try:
            response = requests.get(f"{self.base_url}/contact", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list):
                    self.log_result("Contact GET", True, f"Retrieved {len(data)} messages")
                    return True
                else:
                    self.log_result("Contact GET", False, f"Expected list, got: {type(data)}")
            else:
                self.log_result("Contact GET", False, f"Status {response.status_code}")
        except Exception as e:
            self.log_result("Contact GET", False, f"Request failed: {str(e)}")
        return False

    def test_contact_validation(self):
        """Test contact form validation"""
        # Test missing required fields
        invalid_data = {"name": "Test"}  # Missing email and message
        
        try:
            response = requests.post(
                f"{self.base_url}/contact",
                json=invalid_data,
                headers={"Content-Type": "application/json"},
                timeout=10
            )
            
            # Should return 422 for validation error
            if response.status_code == 422:
                self.log_result("Contact Validation", True, "Correctly rejected invalid data")
                return True
            else:
                self.log_result("Contact Validation", False, f"Expected 422, got {response.status_code}")
        except Exception as e:
            self.log_result("Contact Validation", False, f"Request failed: {str(e)}")
        return False

    def test_admin_login_correct(self):
        """Test admin login with correct password"""
        login_data = {"password": os.environ.get("ADMIN_PASSWORD", "")}
        
        try:
            response = requests.post(
                f"{self.base_url}/admin/login",
                json=login_data,
                headers={"Content-Type": "application/json"},
                timeout=10
            )
            
            if response.status_code == 200:
                data = response.json()
                if data.get("success") is True and "token" in data:
                    self.admin_token = data["token"]
                    self.log_result("Admin Login (Correct)", True)
                    return data["token"]
                else:
                    self.log_result("Admin Login (Correct)", False, f"Invalid response: {data}")
            else:
                self.log_result("Admin Login (Correct)", False, f"Status {response.status_code}: {response.text}")
        except Exception as e:
            self.log_result("Admin Login (Correct)", False, f"Request failed: {str(e)}")
        return None

    def test_admin_login_incorrect(self):
        """Test admin login with incorrect password"""
        login_data = {"password": "wrongpassword"}
        
        try:
            response = requests.post(
                f"{self.base_url}/admin/login",
                json=login_data,
                headers={"Content-Type": "application/json"},
                timeout=10
            )
            
            if response.status_code == 401:
                self.log_result("Admin Login (Incorrect)", True, "Correctly rejected wrong password")
                return True
            else:
                self.log_result("Admin Login (Incorrect)", False, f"Expected 401, got {response.status_code}")
        except Exception as e:
            self.log_result("Admin Login (Incorrect)", False, f"Request failed: {str(e)}")
        return False

    def test_admin_messages(self, token):
        """Test admin messages endpoint with valid token"""
        if not token:
            self.log_result("Admin Messages", False, "No valid token available")
            return False
            
        try:
            response = requests.get(
                f"{self.base_url}/admin/messages",
                headers={"Authorization": f"Bearer {token}"},
                timeout=10
            )
            
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list):
                    self.log_result("Admin Messages", True, f"Retrieved {len(data)} messages")
                    return True
                else:
                    self.log_result("Admin Messages", False, f"Expected list, got: {type(data)}")
            else:
                self.log_result("Admin Messages", False, f"Status {response.status_code}: {response.text}")
        except Exception as e:
            self.log_result("Admin Messages", False, f"Request failed: {str(e)}")
        return False

    def test_admin_messages_no_token(self):
        """Test admin messages endpoint without token (should fail)"""
        try:
            response = requests.get(f"{self.base_url}/admin/messages", timeout=10)
            
            if response.status_code == 401:
                self.log_result("Admin Messages (No Token)", True, "Correctly rejected unauthorized request")
                return True
            else:
                self.log_result("Admin Messages (No Token)", False, f"Expected 401, got {response.status_code}")
        except Exception as e:
            self.log_result("Admin Messages (No Token)", False, f"Request failed: {str(e)}")
        return False

    def run_all_tests(self):
        """Run all API tests"""
        print(f"🧪 Testing Portfolio API at {self.base_url}")
        print("=" * 50)
        
        # Test basic connectivity and root endpoint
        if not self.test_api_root():
            print("❌ API root endpoint failed - stopping tests")
            return self.get_summary()
        
        # Test contact endpoints
        contact_id = self.test_contact_post()
        self.test_contact_get()
        self.test_contact_validation()
        
        # Test admin endpoints
        print("\n🔐 Testing Admin Endpoints...")
        admin_token = self.test_admin_login_correct()
        self.test_admin_login_incorrect()
        self.test_admin_messages(admin_token)
        self.test_admin_messages_no_token()
        
        return self.get_summary()

    def get_summary(self):
        """Return test summary"""
        success_rate = (self.tests_passed / self.tests_run * 100) if self.tests_run > 0 else 0
        
        summary = {
            "total_tests": self.tests_run,
            "passed": self.tests_passed,
            "failed": len(self.failed_tests),
            "success_rate": f"{success_rate:.1f}%",
            "failed_tests": self.failed_tests
        }
        
        print(f"\n📊 Test Results Summary:")
        print(f"Total tests: {summary['total_tests']}")
        print(f"Passed: {summary['passed']}")
        print(f"Failed: {summary['failed']}")
        print(f"Success rate: {summary['success_rate']}")
        
        if self.failed_tests:
            print("\n❌ Failed tests:")
            for failed in self.failed_tests:
                print(f"  - {failed['test']}: {failed['details']}")
        
        return summary

def main():
    tester = PortfolioAPITester()
    summary = tester.run_all_tests()
    
    # Return appropriate exit code
    return 0 if summary["failed"] == 0 else 1

if __name__ == "__main__":
    sys.exit(main())