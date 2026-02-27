#!/bin/bash

BASE_URL="http://localhost:3001/auth"
EMAIL="test_enterprise_${RANDOM}@example.com"
PASSWORD="Password123!"

echo "--- Testing Signup ---"
SIGNUP_RES=$(curl -s -X POST "$BASE_URL/signup" \
  -H "Content-Type: application/json" \
  -d "{\"email\": \"$EMAIL\", \"password\": \"$PASSWORD\", \"full_name\": \"Test User\"}")

echo "Response: $SIGNUP_RES"
ACCESS_TOKEN=$(echo $SIGNUP_RES | jq -r '.accessToken')
REFRESH_TOKEN=$(echo $SIGNUP_RES | jq -r '.refreshToken')

if [ "$ACCESS_TOKEN" == "null" ]; then
  echo "Signup Failed"
  exit 1
fi

echo "Access Token: $ACCESS_TOKEN"
echo "Refresh Token: $REFRESH_TOKEN"

echo "\n--- Testing Login ---"
LOGIN_RES=$(curl -s -X POST "$BASE_URL/login" \
  -H "Content-Type: application/json" \
  -d "{\"email\": \"$EMAIL\", \"password\": \"$PASSWORD\"}")

echo "Response: $LOGIN_RES"
NEW_ACCESS_TOKEN=$(echo $LOGIN_RES | jq -r '.accessToken')

if [ "$NEW_ACCESS_TOKEN" == "null" ]; then
  echo "Login Failed"
  exit 1
fi

echo "\n--- Testing Refresh Token ---"
REFRESH_RES=$(curl -s -X POST "$BASE_URL/refresh-token" \
  -H "Content-Type: application/json" \
  -d "{\"refreshToken\": \"$REFRESH_TOKEN\"}")

echo "Response: $REFRESH_RES"
REFRESHED_ACCESS=$(echo $REFRESH_RES | jq -r '.accessToken')

if [ "$REFRESHED_ACCESS" == "null" ]; then
  echo "Refresh Failed"
  exit 1
fi

echo "\n--- Testing Logout ---"
LOGOUT_RES=$(curl -s -X POST "$BASE_URL/logout" \
  -H "Content-Type: application/json" \
  -d "{\"refreshToken\": \"$REFRESH_TOKEN\"}")

echo "Response: $LOGOUT_RES"

echo "\n--- Verification Complete ---"
