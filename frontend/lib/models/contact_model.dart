class ContactModel {
  final int? id;
  final String nom;
  final String prenom;
  final String telephone;
  final String? email;

  ContactModel({
    this.id,
    required this.nom,
    required this.prenom,
    required this.telephone,
    this.email,
  });

  factory ContactModel.fromJson(Map<String, dynamic> json) {
    return ContactModel(
      id: json['id'],
      nom: json['nom'],
      prenom: json['prenom'],
      telephone: json['telephone'],
      email: json['email'],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'nom': nom,
      'prenom': prenom,
      'telephone': telephone,
      'email': email,
    };
  }
}