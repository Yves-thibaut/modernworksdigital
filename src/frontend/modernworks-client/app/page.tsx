'use client';

import { useState, useEffect } from 'react';
import {
  Menu, X, ChevronRight, Play, Star, Users,
  Globe, Smartphone, PenTool, GraduationCap,
  CheckCircle, ArrowRight, Phone, Mail, MapPin,
  Facebook, Linkedin, Instagram, Twitter, Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { saveConsultationData, ConsultationData } from '@/lib/consultationService';
import { useToast } from '@/hooks/use-toast';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [projectFilter, setProjectFilter] = useState('Tous');

  // États pour le formulaire
  const [formData, setFormData] = useState<ConsultationData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    projectType: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fonction pour gérer les changements dans le formulaire
  const handleInputChange = (field: keyof ConsultationData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Fonction pour faire défiler vers une section
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
    // Fermer le menu mobile si ouvert
    setIsMenuOpen(false);
  };

  // Fonction pour soumettre le formulaire
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation basique
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone || !formData.company || !formData.projectType) {
      toast({
        title: "Erreur",
        description: "Veuillez remplir tous les champs obligatoires.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await saveConsultationData(formData);

      if (result.success) {
        toast({
          title: "Succès !",
          description: "Votre demande de consultation a été envoyée avec succès. Nous vous contacterons sous 48h.",
        });

        // Réinitialiser le formulaire
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          company: '',
          projectType: '',
          message: ''
        });
      } else {
        throw new Error('Erreur lors de la sauvegarde');
      }
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Une erreur est survenue. Veuillez réessayer plus tard.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const services = [
    {
      icon: Globe,
      title: "Sites Web & E-commerce",
      description: "Devenez visible sur internet, communiquez à tout moment sur votre entreprise, ses produits ou services. Nous créons des sites vitrines, e-commerce, plateformes sur mesure...",
      features: ["Sites vitrine", "E-commerce", "Plateformes sur mesure", "SEO optimisé"]
    },
    {
      icon: Smartphone,
      title: "Applications Mobiles",
      description: "Un moyen plus rapide et efficace pour vos clients d'accéder à vos services. Nous développons des applications mobiles natives et hybrides.",
      features: ["Apps natives", "Apps hybrides", "UI/UX Design", "App Store publication"]
    },
    {
      icon: PenTool,
      title: "Communication Digitale & Branding",
      description: "Développez votre image de marque et votre présence digitale. Stratégies marketing, identité visuelle, campagnes digitales...",
      features: ["Identité visuelle", "Marketing digital", "Campagnes publicitaires", "Community management"]
    },
    {
      icon: GraduationCap,
      title: "Formation & Consulting Digital",
      description: "Accompagnement et formation de vos équipes. Workshops, bootcamps d'innovation, stratégies de transformation digitale...",
      features: ["Formations sur mesure", "Consulting stratégique", "Workshops", "Accompagnement équipes"]
    }
  ];

  const workProcess = [
    {
      step: "01",
      title: "Analyse & Recherche",
      description: "Compréhension approfondie de vos besoins et analyse du marché"
    },
    {
      step: "02",
      title: "Stratégie & Conception",
      description: "Développement de solutions sur mesure adaptées à vos objectifs"
    },
    {
      step: "03",
      title: "Développement & Tests",
      description: "Création et optimisation techniques avec tests rigoureux"
    },
    {
      step: "04",
      title: "Lancement & Formation",
      description: "Déploiement et accompagnement complet de vos équipes"
    }
  ];

  const testimonials = [
    {
      name: "Marie Ngozi",
      company: "CEO, Fashion Store Cameroun",
      rating: 5,
      text: "ModernWorks Digital a transformé notre présence en ligne. Notre chiffre d'affaires a augmenté de 300% depuis le lancement de notre site e-commerce."
    },
    {
      name: "Jean-Baptiste Fotso",
      company: "Directeur, Logistics Plus",
      rating: 5,
      text: "L'application mobile développée par l'équipe a révolutionné notre processus de livraison. Un travail professionnel et un suivi exceptionnel."
    },
    {
      name: "Aminata Koné",
      company: "Fondatrice, Edu-Tech Solutions",
      rating: 5,
      text: "La consultation gratuite m'a ouvert les yeux sur les opportunités digitales. Aujourd'hui, notre plateforme éducative touche des milliers d'étudiants."
    }
  ];

  const projects = [
    { title: "E-Commerce Fashion", category: "E-commerce", image: "https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
    { title: "App Mobile Banking", category: "Mobile", image: "https://images.pexels.com/photos/8849295/pexels-photo-8849295.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
    { title: "Site Vitrine Corporate", category: "Web", image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
    { title: "Identité Visuelle Startup", category: "Branding", image: "https://images.pexels.com/photos/7947664/pexels-photo-7947664.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
    { title: "Plateforme E-learning", category: "Web", image: "https://images.pexels.com/photos/5905709/pexels-photo-5905709.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
    { title: "App Delivery", category: "Mobile", image: "https://images.pexels.com/photos/4393021/pexels-photo-4393021.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" }
  ];

  const filteredProjects = projectFilter === 'Tous'
    ? projects
    : projects.filter(project => project.category === projectFilter);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
        }`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            {/* Logo */}
            <div className="flex-shrink-0">
              <img 
                src="/logo-modern-works-digital.png" 
                alt="ModernWorks Digital" 
                className="h-8 sm:h-10 w-auto" 
              />
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
              {[
                { name: 'Accueil', id: 'accueil' },
                { name: 'Services', id: 'services' },
                { name: 'Réalisations', id: 'realisations' },
                { name: 'Contact', id: 'contact' }
              ].map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.id)}
                  className="text-slate-700 hover:text-orange-500 transition-colors font-medium cursor-pointer text-sm xl:text-base"
                >
                  {item.name}
                </button>
              ))}
            </div>

            {/* Desktop CTA Button */}
            <div className="hidden lg:flex items-center">
              <Button
                onClick={() => scrollToSection('contact')}
                className="bg-orange-500 hover:bg-orange-600 text-white animate-pulse text-xs xl:text-sm px-3 xl:px-4 py-2"
              >
                <span className="hidden xl:inline">Book a </span>
                <span className="text-yellow-300 font-bold mx-1">FREE</span>
                <span className="hidden xl:inline"> Digital Consultation</span>
                <span className="xl:hidden">Consultation</span>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white shadow-lg border-t">
            <div className="px-4 py-6 space-y-4">
              {[
                { name: 'Accueil', id: 'accueil' },
                { name: 'Services', id: 'services' },
                { name: 'Réalisations', id: 'realisations' },
                { name: 'Contact', id: 'contact' }
              ].map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.id)}
                  className="block text-slate-700 hover:text-orange-500 font-medium w-full text-left py-2 text-base"
                >
                  {item.name}
                </button>
              ))}
              <div className="pt-4 border-t">
                <Button
                  onClick={() => scrollToSection('contact')}
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3"
                >
                  Book a FREE Consultation
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="accueil" className="relative min-h-screen flex items-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden pt-16 sm:pt-20">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-4 sm:left-10 w-48 sm:w-72 h-48 sm:h-72 bg-orange-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-4 sm:right-10 w-64 sm:w-96 h-64 sm:h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 w-48 sm:w-64 h-48 sm:h-64 bg-yellow-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 animate-fade-in leading-tight">
                ModernWorks
                <span className="block text-orange-400">Digital</span>
              </h1>

              <p className="text-lg sm:text-xl md:text-2xl text-orange-300 mb-3 sm:mb-4 font-medium">
                Marketing digital & Solutions Web innovantes
              </p>

              <p className="text-base sm:text-lg text-gray-300 mb-6 sm:mb-8 max-w-2xl leading-relaxed mx-auto lg:mx-0">
                L'agence de développement digital ModernWorks accompagne et soutient ses clients
                tout au long du processus de leur transformation digitale, garantissant le
                développement durable de leurs activités.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8 sm:mb-12">
                <Button
                  onClick={() => scrollToSection('services')}
                  size="lg"
                  className="bg-orange-500 hover:bg-orange-600 text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg animate-pulse"
                >
                  Découvrir nos services
                  <Play className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                </Button>
              </div>

              {/* Statistics */}
              <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 text-center lg:text-left">
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-orange-400">10+</div>
                  <div className="text-gray-400 text-sm sm:text-base">Projets</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-orange-400">15+</div>
                  <div className="text-gray-400 text-sm sm:text-base">Clients Satisfaits</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-orange-400">3+</div>
                  <div className="text-gray-400 text-sm sm:text-base">Années d'Excellence</div>
                </div>
              </div>
            </div>

            <div className="relative mt-8 lg:mt-0">
              <div className="bg-gradient-to-r from-orange-400 to-yellow-400 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 transform rotate-3 sm:rotate-6 hover:rotate-0 sm:hover:rotate-3 transition-transform duration-500">
                <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 transform -rotate-3 sm:-rotate-6">
                  <div className="space-y-3 sm:space-y-4">
                    <div className="h-3 sm:h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-3 sm:h-4 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-24 sm:h-32 bg-gradient-to-br from-orange-100 to-yellow-100 rounded-lg flex items-center justify-center">
                      <Globe className="h-12 w-12 sm:h-16 sm:w-16 text-orange-500" />
                    </div>
                    <div className="flex space-x-2">
                      <div className="h-6 sm:h-8 bg-orange-500 rounded w-16 sm:w-20"></div>
                      <div className="h-6 sm:h-8 bg-gray-200 rounded w-12 sm:w-16"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">
              FONCTIONNALITÉS - Quels sont nos services ?
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Forts de notre expérience multisectorielle, nous nous engageons à fournir à nos clients
              des outils numériques innovants pour développer leurs projets et répondre aux demandes du marché.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg">
                <CardContent className="p-8">
                  <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-orange-500 transition-colors">
                    <service.icon className="h-8 w-8 text-orange-500 group-hover:text-white transition-colors" />
                  </div>

                  <h3 className="text-xl font-bold text-slate-800 mb-4">
                    {service.title}
                  </h3>

                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* <Button variant="link" className="text-orange-500 hover:text-orange-600 p-0">
                    Lire plus
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button> */}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Free Consultation Section */}
      <section id="contact" className="py-24 bg-gradient-to-r from-slate-900 to-slate-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Réservez Votre Consultation Digitale
                <span className="text-yellow-400">GRATUITE</span>
              </h2>

              <p className="text-xl text-gray-300 mb-8">
                30 minutes pour analyser vos besoins et vous proposer une stratégie sur mesure
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center">
                  <CheckCircle className="h-6 w-6 text-green-400 mr-3" />
                  <span className="text-gray-300">Sans engagement</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-6 w-6 text-green-400 mr-3" />
                  <span className="text-gray-300">Analyse gratuite</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-6 w-6 text-green-400 mr-3" />
                  <span className="text-gray-300">Réponse sous 48h</span>
                </div>
              </div>

              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=500&h=400&fit=crop"
                  alt="Consultation digitale"
                  className="rounded-2xl shadow-2xl"
                />
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-2xl">
              <h3 className="text-2xl font-bold text-slate-800 mb-6">
                Formulaire de Réservation
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <Input
                    placeholder="Nom"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    required
                  />
                  <Input
                    placeholder="Prénom"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    required
                  />
                </div>

                <Input
                  type="email"
                  placeholder="Email professionnel"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  required
                />
                <Input
                  type="tel"
                  placeholder="Téléphone"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  required
                />
                <Input
                  placeholder="Nom de l'entreprise"
                  value={formData.company}
                  onChange={(e) => handleInputChange('company', e.target.value)}
                  required
                />

                <Select onValueChange={(value) => handleInputChange('projectType', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Type de projet" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="web">Site Web</SelectItem>
                    <SelectItem value="mobile">Application Mobile</SelectItem>
                    <SelectItem value="ecommerce">E-commerce</SelectItem>
                    <SelectItem value="branding">Branding</SelectItem>
                    <SelectItem value="consulting">Consulting</SelectItem>
                    <SelectItem value="formation">Autre</SelectItem>
                  </SelectContent>
                </Select>

                <Textarea
                  placeholder="Message (optionnel)"
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                />

                <Button
                  type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 text-lg"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      Réserver ma consultation GRATUITE
                      <ChevronRight className="ml-2 h-5 w-5" />
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-slate-800 mb-6">
                À propos de ModernWorks Digital
              </h2>

              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Nous sommes une agence de développement digital créée en 2022, spécialisée dans la
                transformation numérique des entreprises africaines. Notre mission est d'accompagner
                nos clients dans leur évolution digitale avec des solutions innovantes et personnalisées.
              </p>

              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Basés à Douala, au Cameroun, nous combinons expertise technique internationale et
                compréhension profonde du marché local pour créer des solutions qui génèrent de
                vrais résultats pour nos clients.
              </p>

              <Button
                onClick={() => scrollToSection('contact')}
                size="lg"
                className="bg-slate-800 hover:bg-slate-900 text-white"
              >
                En savoir plus
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop"
                alt="Équipe ModernWorks"
                className="rounded-2xl shadow-lg"
              />
              <img
                src="https://images.pexels.com/photos/3182773/pexels-photo-3182773.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop"
                alt="Bureau ModernWorks"
                className="rounded-2xl shadow-lg mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Work Process Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">
              WORK FLOW - Notre processus de travail
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Nous entreprenons chaque projet avec passion pour transformer la vision de nos clients en réalité digitale
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {workProcess.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-shadow group">
                  <div className="bg-orange-500 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-6 group-hover:scale-110 transition-transform">
                    {step.step}
                  </div>

                  <h3 className="text-xl font-bold text-slate-800 mb-4">
                    {step.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {index < workProcess.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-orange-300"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">
              Ce que disent nos clients
            </h2>
            <p className="text-xl text-gray-600">
              Leurs succès sont notre fierté
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-2xl transition-shadow">
                <CardContent className="p-8">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>

                  <p className="text-gray-600 mb-6 italic leading-relaxed">
                    "{testimonial.text}"
                  </p>

                  <div className="flex items-center">
                    <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-lg mr-4">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div className="font-semibold text-slate-800">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-gray-600">
                        {testimonial.company}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Preview Section */}
      <section id="realisations" className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">
              Nos Réalisations Récentes
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Découvrez quelques-uns de nos projets les plus réussis
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {['Tous', 'Web', 'Mobile', 'E-commerce', 'Branding'].map((filter) => (
                <Button
                  key={filter}
                  variant={projectFilter === filter ? 'default' : 'outline'}
                  onClick={() => setProjectFilter(filter)}
                  className={projectFilter === filter ? 'bg-orange-500 hover:bg-orange-600' : ''}
                >
                  {filter}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div key={index} className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <div className="text-white">
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <p className="text-orange-300">{project.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* <div className="text-center mt-12">
            <Button size="lg" className="bg-slate-800 hover:bg-slate-900 text-white">
              Voir tous nos projets
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div> */}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-4 gap-8 mb-12">
            <div className="lg:col-span-1">
              <h3 className="text-2xl font-bold mb-4">
                ModernWorks <span className="text-orange-400">Digital</span>
              </h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Nous accompagnons et soutenons nos clients tout au long de leur transformation digitale.
              </p>
              <p className="text-sm text-orange-400 font-medium">
                "Innovating Your Tomorrow, Today"
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-6">Liens utiles</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">À Propos de nous</a></li>
                <li><a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">Notre équipe</a></li>
                <li><a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">Politique de confidentialité</a></li>
                <li><a href="#" className="text-orange-400 hover:text-orange-300 transition-colors">Book a FREE Digital Consultation</a></li>
                <li><a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">Obtenir un devis</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-6">Nos services</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">Développement Web</a></li>
                <li><a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">Applications Mobiles</a></li>
                <li><a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">Design & Branding</a></li>
                <li><a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">Formation Digitale</a></li>
                <li><a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">Consulting Digital</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-6">Entrer en contact</h4>
              <div className="space-y-4">
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 text-orange-400 mr-3" />
                  <span className="text-gray-400">Douala, Cameroun</span>
                </div>
                <div className="flex items-center">
                  <Mail className="h-5 w-5 text-orange-400 mr-3" />
                  <a href="mailto:info@modernworksdigital.com" className="text-gray-400 hover:text-orange-400 transition-colors">
                    info@modernworksdigital.com
                  </a>
                </div>
                <div className="flex items-center">
                  <Phone className="h-5 w-5 text-orange-400 mr-3" />
                  <a href="tel:+237677438521" className="text-gray-400 hover:text-orange-400 transition-colors">
                    (+237) 677-438-521
                  </a>
                </div>
              </div>

              <div className="flex space-x-4 mt-6">
                <a href="#" className="bg-slate-800 p-2 rounded-lg hover:bg-orange-500 transition-colors">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="#" className="bg-slate-800 p-2 rounded-lg hover:bg-orange-500 transition-colors">
                  <Linkedin className="h-5 w-5" />
                </a>
                <a href="#" className="bg-slate-800 p-2 rounded-lg hover:bg-orange-500 transition-colors">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="#" className="bg-slate-800 p-2 rounded-lg hover:bg-orange-500 transition-colors">
                  <Twitter className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8">
            <div className="flex flex-col md:flex-row justify-center items-center">
              <p className="text-gray-400 text-sm">
                © 2025 ModernWorks Digital. Tous droits réservés.
              </p>

            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}