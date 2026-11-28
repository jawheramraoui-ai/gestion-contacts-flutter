import 'package:flutter/material.dart';

class AppConstants {
  // 10.0.2.2 pointe vers le localhost de ton PC depuis l'émulateur Android
  static const String baseUrl = 'http://10.0.2.2:3000/api';
  static const String authUrl = '$baseUrl/auth';
  static const String contactsUrl = '$baseUrl/contacts';

  // Palette de couleurs
  static const Color primaryColor = Color(0xFF1E88E5);
  static const Color secondaryColor = Color(0xFF1565C0);
  static const Color backgroundColor = Color(0xFFF5F7FA);
  static const Color errorColor = Color(0xFFD32F2F);
}