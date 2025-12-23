package models

import "time"

type User struct {
	ID           int       `json:"id"`
	Username     string    `json:"username"`
	MobileNumber string    `json:"mobile_number"`
	CreatedAt    time.Time `json:"created_at"`
}

type LoginRequest struct {
	Username     string `json:"username"`
	MobileNumber string `json:"mobile_number" binding:"required"`
}

type LoginResponse struct {
	Success bool   `json:"success"`
	Message string `json:"message"`
	User    *User  `json:"user,omitempty"`
}
