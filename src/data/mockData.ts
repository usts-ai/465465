import { DocumentType, UserDocument, Step, FAQ, Testimonial, Feature } from '../types';

export const documentTypes: DocumentType[] = [
  {
    id: '1',
    name: 'Carte d\'identité',
    description: 'Pièce d\'identité en cours de validité (CNI, passeport)',
    required: true,
    icon: 'id-card'
  },
  {
    id: '2',
    name: 'Justificatif de domicile',
    description: 'Document de moins de 6 mois (facture électricité, eau, etc.)',
    required: true,
    icon: 'home'
  },
  {
    id: '3',
    name: 'Certificat d\'immatriculation',
    description: 'Carte grise originale ou copie certifiée',
    required: true,
    icon: 'file-text'
  },
  {
    id: '4',
    name: 'Certificat de cession',
    description: 'Document signé par le vendeur (pour un véhicule d\'occasion)',
    required: false,
    icon: 'file-signature'
  },
  {
    id: '5',
    name: 'Contrôle technique',
    description: 'Document datant de moins de 6 mois pour les véhicules de plus de 4 ans',
    required: false,
    icon: 'car'
  }
];

export const userDocuments: UserDocument[] = [
  {
    id: '101',
    documentType: '1',
    fileName: 'carte-identite.pdf',
    uploadDate: '2025-09-15T14:30:00',
    status: 'approved'
  },
  {
    id: '102',
    documentType: '2',
    fileName: 'facture-edf-septembre.pdf',
    uploadDate: '2025-09-16T10:15:00',
    status: 'pending'
  }
];

export const processSteps: Step[] = [
  {
    id: 1,
    title: 'Création de compte',
    description: 'Créez votre compte personnel ou professionnel en quelques clics',
    icon: 'user-plus',
    completed: true
  },
  {
    id: 2,
    title: 'Téléchargement des documents',
    description: 'Importez tous les documents nécessaires à votre demande',
    icon: 'upload',
    completed: true
  },
  {
    id: 3,
    title: 'Vérification',
    description: 'Notre équipe vérifie la conformité de vos documents',
    icon: 'check-circle',
    completed: false
  },
  {
    id: 4,
    title: 'Paiement',
    description: 'Réglez les frais de traitement de votre dossier',
    icon: 'credit-card',
    completed: false
  },
  {
    id: 5,
    title: 'Édition carte grise',
    description: 'Votre carte grise est éditée et vous sera expédiée',
    icon: 'file-invoice',
    completed: false
  }
];

export const faqs: FAQ[] = [
  {
    question: 'Combien de temps faut-il pour obtenir ma carte grise ?',
    answer: 'En moyenne, le délai d\'obtention est de 5 à 10 jours ouvrés après validation de votre dossier complet et du paiement.'
  },
  {
    question: 'Quels formats de documents sont acceptés ?',
    answer: 'Nous acceptons les formats PDF, JPG et PNG avec une taille maximale de 5 Mo par document.'
  },
  {
    question: 'Comment puis-je suivre l\'avancement de ma demande ?',
    answer: 'Vous pouvez suivre votre demande en temps réel depuis votre espace personnel dans l\'application.'
  },
  {
    question: 'Est-ce que je peux faire une demande pour un véhicule d\'entreprise ?',
    answer: 'Oui, notre application est adaptée aussi bien aux particuliers qu\'aux professionnels. Des options spécifiques sont disponibles pour les entreprises.'
  },
  {
    question: 'Quels moyens de paiement sont acceptés ?',
    answer: 'Nous acceptons les paiements par carte bancaire, virement bancaire et PayPal pour plus de flexibilité.'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sophie Martin',
    position: 'Particulier',
    company: '',
    content: 'J\'ai obtenu ma carte grise en moins d\'une semaine ! L\'application est vraiment simple d\'utilisation et le service client très réactif.',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
    rating: 5
  },
  {
    id: '2',
    name: 'Thomas Durand',
    position: 'Gérant',
    company: 'Auto École Durand',
    content: 'En tant que professionnel de l\'automobile, je gère plusieurs dizaines de cartes grises par mois. Cette application m\'a fait gagner un temps précieux !',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
    rating: 4
  },
  {
    id: '3',
    name: 'Marie Leclerc',
    position: 'Directrice Administrative',
    company: 'Transport Express',
    content: 'Nous gérons une flotte de 50 véhicules et cette solution nous permet de centraliser toutes nos demandes de carte grise. Un vrai gain d\'efficacité !',
    avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150',
    rating: 5
  }
];

export const features: Feature[] = [
  {
    id: '1',
    title: 'Simple et rapide',
    description: 'Obtenez votre carte grise en quelques clics, sans déplacement en préfecture',
    icon: 'bolt'
  },
  {
    id: '2',
    title: 'Sécurisé',
    description: 'Vos données personnelles sont cryptées et stockées en toute sécurité',
    icon: 'shield'
  },
  {
    id: '3',
    title: 'Support réactif',
    description: 'Notre équipe de support est disponible 6j/7 pour vous accompagner',
    icon: 'headset'
  },
  {
    id: '4',
    title: 'Suivi en temps réel',
    description: 'Suivez l\'avancement de votre demande à chaque étape du processus',
    icon: 'chart-line'
  },
  {
    id: '5',
    title: 'Multi-support',
    description: 'Utilisez notre service sur ordinateur, tablette ou smartphone',
    icon: 'devices'
  },
  {
    id: '6',
    title: 'Pour tous',
    description: 'Solution adaptée aux particuliers comme aux professionnels',
    icon: 'users'
  }
];
