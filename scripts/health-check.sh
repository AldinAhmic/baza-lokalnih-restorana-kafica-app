#!/bin/bash

echo "Checking frontend..."
curl -f http://localhost:80 || echo "Frontend DOWN"

echo "Checking backend..."
curl -f http://localhost:3001/restaurants || echo "Backend DOWN"

echo "Done!"