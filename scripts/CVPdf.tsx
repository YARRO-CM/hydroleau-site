import React from "react";
import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: {
    flexDirection: "column",
    backgroundColor: "#FFFFFF",
    padding: 30,
    fontSize: 12,
    fontFamily: "Helvetica",
  },
  header: {
    marginBottom: 20,
    textAlign: "center",
    borderBottomWidth: 2,
    borderBottomColor: "#1e40af",
    borderBottomStyle: "solid",
    paddingBottom: 10,
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1e3a8a",
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: "#374151",
    fontStyle: "italic",
    marginBottom: 10,
  },
  contactInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 5,
  },
  section: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1e40af",
    borderBottomWidth: 1,
    borderBottomColor: "#1e40af",
    borderBottomStyle: "solid",
    marginBottom: 8,
    paddingBottom: 3,
  },
  educationItem: {
    marginBottom: 10,
  },
  institution: {
    fontWeight: "bold",
    marginBottom: 2,
  },
  period: {
    fontStyle: "italic",
    color: "#6b7280",
  },
  bulletPoint: {
    flexDirection: "row",
    marginBottom: 3,
  },
  bullet: {
    width: 10,
  },
  bulletText: {
    flex: 1,
  },
});

const CVPdf: React.FC = () => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.name}>YARRO Lassine</Text>
        <Text style={styles.subtitle}>
          Candidat Master M2 Hydrologie et Hydrogéologie – Bourse d'Excellence Eiffel 2026/2027
        </Text>

        <View style={styles.contactInfo}>
          <Text>LASSINE.YARRO@iav.ac.ma</Text>
          <Text>+212 618-507385</Text>
          <Text>Rabat, Maroc</Text>
        </View>
        <View style={styles.contactInfo}>
          <Text>26/07/2003 (22 ans)</Text>
          <Text>Nationalité Malienne</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>OBJECTIF PROFESSIONNEL</Text>
        <Text>
          Intégrer le Master M2 Hydrologie et Hydrogéologie de l'Université Paris-Saclay pour me spécialiser
          dans la gestion durable des eaux souterraines. Mon ambition est de contribuer à la sécurité hydrique
          du Sahel grâce à une expertise en modélisation hydrogéologique, avec un projet de doctorat puis la
          création d'un bureau d'études spécialisé en Afrique de l'Ouest.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>FORMATION</Text>

        <View style={styles.educationItem}>
          <Text style={styles.institution}>Cycle Ingénieur en Génie Rural</Text>
          <Text>Institut Agronomique et Vétérinaire Hassan II, Rabat (Maroc)</Text>
          <Text style={styles.period}>2023 - Présent</Text>
          <Text>Spécialisation : Hydraulique, Infrastructures et Environnement</Text>
          <View style={styles.bulletPoint}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>1ère année : Moyenne 14,38/20 - Classement 10/45</Text>
          </View>
          <View style={styles.bulletPoint}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>2ème année : Moyenne 15,38/20 - Classement 12/45</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>EXPÉRIENCES PROFESSIONNELLES</Text>

        <View style={styles.educationItem}>
          <Text style={styles.institution}>Stage - Alimentation en Eau Potable (AEP)</Text>
          <Text>IAV Hassan II, Régions Gharb-Bouregreg et Chaouia</Text>
          <Text style={styles.period}>Juil. - Sept. 2025 (3 mois)</Text>
          <View style={styles.bulletPoint}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>Modélisation hydraulique sous EPANET pour schéma directeur AEP</Text>
          </View>
          <View style={styles.bulletPoint}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>Estimation des besoins en eau à l'horizon 2050</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>COMPÉTENCES STRATÉGIQUES</Text>
        <View style={styles.bulletPoint}>
          <Text style={styles.bullet}>•</Text>
          <Text style={styles.bulletText}>SIG & Modélisation : ArcGIS Pro, QGIS, EPANET, Python</Text>
        </View>
        <View style={styles.bulletPoint}>
          <Text style={styles.bullet}>•</Text>
          <Text style={styles.bulletText}>Hydraulique & Hydrogéologie : Réseaux AEP, Qualité de l'eau</Text>
        </View>
        <View style={styles.bulletPoint}>
          <Text style={styles.bullet}>•</Text>
          <Text style={styles.bulletText}>Recherche & Innovation : IA appliquée, Analyse de données</Text>
        </View>
      </View>
    </Page>
  </Document>
);

export default CVPdf;