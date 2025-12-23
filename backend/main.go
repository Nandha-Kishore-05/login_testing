package main

import (
	"log"
	"login-system/pkg/database"
	"login-system/pkg/handlers"
	"login-system/pkg/middleware"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
)

func init() {
	err := godotenv.Load()
	if err != nil {
		log.Println("⚠ No .env file found")
	}

	err = database.InitDB()
	if err != nil {
		log.Fatalf("Failed to connect to database: %v", err)
	}
}

func main() {
	defer database.CloseDB()

	router := gin.Default()

	router.Use(middleware.CORSMiddleware())

	router.POST("/api/login", handlers.Login)

	port := os.Getenv("SERVER_PORT")
	if port == "" {
		port = "8080"
	}

	
	router.Run(":" + port)
}
