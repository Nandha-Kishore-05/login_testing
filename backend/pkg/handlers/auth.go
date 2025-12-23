package handlers

import (
	"database/sql"
	
	"login-system/pkg/database"
	"login-system/pkg/models"
	"net/http"

	"github.com/gin-gonic/gin"
)

func Login(c *gin.Context) {
	var loginReq models.LoginRequest

	if err := c.ShouldBindJSON(&loginReq); err != nil {
		c.JSON(http.StatusBadRequest, models.LoginResponse{
			Success: false,
			Message: "Invalid request",
		})
		return
	}

	if loginReq.MobileNumber == "" {
		c.JSON(http.StatusBadRequest, models.LoginResponse{
			Success: false,
			Message: "Mobile number required",
		})
		return
	}

	var userID int
	var storedMobile string
	var storedUsername string
	err := database.DB.QueryRow(
		"SELECT id, mobile_number, username FROM users WHERE mobile_number = ?",
		loginReq.MobileNumber,
	).Scan(&userID, &storedMobile, &storedUsername)

	if err == sql.ErrNoRows {
		c.JSON(http.StatusUnauthorized, models.LoginResponse{
			Success: false,
			Message: "Phone number not registered",
		})
	
		return
	} else if err != nil {
		
		c.JSON(http.StatusInternalServerError, models.LoginResponse{
			Success: false,
			Message: "Database error",
		})
		return
	}

	c.JSON(http.StatusOK, models.LoginResponse{
		Success: true,
		Message: "Login successful",
		User: &models.User{
			ID:           userID,
			Username:     storedUsername,
			MobileNumber: storedMobile,
		},
	})
	
}
