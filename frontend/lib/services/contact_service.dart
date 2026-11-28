import 'dart:convert';
import 'package:http/http.dart' as http;
import '../core/constants.dart';
import '../models/contact_model.dart';
import 'auth_service.dart';

class ContactService {
  // Prépare les headers avec le Token JWT
  static Future _getHeaders() async {
    final token = await AuthService.getToken();
    return {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer $token',
    };
  }

  // GET : Lister les contacts
  static Future<List<ContactModel>> getContacts() async {
    final headers = Map<String, String>.from(await _getHeaders());
    final response = await http.get(
      Uri.parse(AppConstants.contactsUrl),
      headers: headers,
    );

    if (response.statusCode == 200) {
      final List<dynamic> data = jsonDecode(response.body);
      return data.map((json) => ContactModel.fromJson(json)).toList();
    } else {
      throw Exception('Impossible de charger les contacts');
    }
  }

  // POST : Ajouter un contact
  static Future<void> addContact(ContactModel contact) async {
    final headers = Map<String, String>.from(await _getHeaders());
    final response = await http.post(
      Uri.parse(AppConstants.contactsUrl),
      headers: headers,
      body: jsonEncode(contact.toJson()),
    );

    if (response.statusCode != 201) {
      final data = jsonDecode(response.body);
      throw Exception(data['message'] ?? 'Erreur lors de l\'ajout');
    }
  }

  // PUT : Modifier un contact
  static Future<void> updateContact(int id, ContactModel contact) async {
    final headers = Map<String, String>.from(await _getHeaders());
    final response = await http.put(
      Uri.parse('${AppConstants.contactsUrl}/$id'),
      headers: headers,
      body: jsonEncode(contact.toJson()),
    );

    if (response.statusCode != 200) {
      final data = jsonDecode(response.body);
      throw Exception(data['message'] ?? 'Erreur lors de la modification');
    }
  }

  // DELETE : Supprimer un contact
  static Future<void> deleteContact(int id) async {
    final headers = Map<String, String>.from(await _getHeaders());
    final response = await http.delete(
      Uri.parse('${AppConstants.contactsUrl}/$id'),
      headers: headers,
    );

    if (response.statusCode != 200) {
      final data = jsonDecode(response.body);
      throw Exception(data['message'] ?? 'Erreur lors de la suppression');
    }
  }
}