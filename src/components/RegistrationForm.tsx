import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, AlertCircle, Phone, Mail, MapPin, Download, FileText, FileType, MessageSquare } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import emailjs from 'emailjs-com';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import htmlToDocx from 'html-to-docx';

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  city: string;
  educationLevel: string;
  studyField: string;
  destinationCountries: string[];
  howHeard: string;
};

const RegistrationForm: React.FC = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<FormData>({
    firstName: '', lastName: '', email: '', phone: '', city: '',
    educationLevel: '', studyField: '', destinationCountries: [], howHeard: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [hasBeenRedirected, setHasBeenRedirected] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const progress = (window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (scrollProgress >= 50 && submitStatus !== 'success' && !hasBeenRedirected) {
      setHasBeenRedirected(true);
      setTimeout(() => {
        window.open('https://chat.whatsapp.com/Ko9Gu7Q8LgU9XuiVqL2K84?mode=ems_copy_t', '_blank');
      }, 3000);
    }
  }, [scrollProgress, submitStatus, hasBeenRedirected]);

  const educationLevels = ['level.option1', 'level.option2', 'level.option3', 'level.option4', 'level.option5', 'level.option6'];
  const studyFields = ['field.option1', 'field.option2', 'field.option3', 'field.option4', 'field.option5', 'field.option6', 'field.option7', 'field.option8', 'field.option9'];
  const countries = ['États-Unis', 'Canada', 'Angleterre', 'France', 'Malte', 'Turquie', 'Chine', 'Inde'];
  const howHeardOptions = ['howheard.option1', 'howheard.option2', 'howheard.option3', 'howheard.option4', 'howheard.option5', 'howheard.option6'];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCountryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      destinationCountries: checked ? [...prev.destinationCountries, value] : prev.destinationCountries.filter(c => c !== value)
    }));
  };

  const generateEmailHTML = (data: FormData) => {
    return `
      <div style="font-family: Arial, sans-serif; line-height: 1.6;">
        <h2 style="color: #059669;">Nouvelle Inscription: Journée Clinique des Bourses</h2>
        <p>Une nouvelle personne s'est inscrite à l'événement.</p>
        <table style="width: 100%; border-collapse: collapse;">
          <tr style="background-color: #f2f2f2;"><td style="padding: 8px; border: 1px solid #ddd;">Prénom</td><td style="padding: 8px; border: 1px solid #ddd;">${data.firstName}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #ddd;">Nom</td><td style="padding: 8px; border: 1px solid #ddd;">${data.lastName}</td></tr>
          <tr style="background-color: #f2f2f2;"><td style="padding: 8px; border: 1px solid #ddd;">Email</td><td style="padding: 8px; border: 1px solid #ddd;">${data.email}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #ddd;">Téléphone</td><td style="padding: 8px; border: 1px solid #ddd;">${data.phone}</td></tr>
          <tr style="background-color: #f2f2f2;"><td style="padding: 8px; border: 1px solid #ddd;">Ville/Pays</td><td style="padding: 8px; border: 1px solid #ddd;">${data.city}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #ddd;">Niveau d'études</td><td style="padding: 8px; border: 1px solid #ddd;">${t(data.educationLevel)}</td></tr>
          <tr style="background-color: #f2f2f2;"><td style="padding: 8px; border: 1px solid #ddd;">Domaine d'études</td><td style="padding: 8px; border: 1px solid #ddd;">${t(data.studyField)}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #ddd;">Pays de destination</td><td style="padding: 8px; border: 1px solid #ddd;">${data.destinationCountries.join(', ')}</td></tr>
          <tr style="background-color: #f2f2f2;"><td style="padding: 8px; border: 1px solid #ddd;">Source</td><td style="padding: 8px; border: 1px solid #ddd;">${t(data.howHeard)}</td></tr>
        </table>
      </div>
    `;
  };

  const handleDownloadPDF = () => {
    if (!summaryRef.current) return;
    html2canvas(summaryRef.current).then(canvas => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Go2skul-Inscription-${formData.lastName}.pdf`);
    });
  };

  const handleDownloadWord = async () => {
    if (!summaryRef.current) return;
    const htmlString = `<!DOCTYPE html><html><head><meta charset="UTF-8"></head><body>${summaryRef.current.innerHTML}</body></html>`;
    
    try {
      const blob = await htmlToDocx(htmlString);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = `Go2skul-Inscription-${formData.lastName}.docx`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error("Erreur lors de la génération du document Word:", error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

    if (!publicKey || !serviceId || !templateId || publicKey.includes("YOUR_")) {
      setSubmitStatus('error');
      setIsSubmitting(false);
      return;
    }

    try {
      await emailjs.send(serviceId, templateId, {
        to_email: 'go2skulkamer@gmail.com',
        subject: `Nouvelle inscription - ${formData.firstName} ${formData.lastName}`,
        message: generateEmailHTML(formData),
        from_name: `${formData.firstName} ${formData.lastName}`,
        reply_to: formData.email,
      }, publicKey);

      setSubmitStatus('success');
      setHasBeenRedirected(true);
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="registration" className="py-20 bg-gradient-to-br from-emerald-50 to-blue-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">{t('form.title')}</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">{t('form.subtitle')}</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }} className="space-y-8">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">{t('form.contact.info')}</h3>
              <div className="space-y-4 text-gray-700">
                <div className="flex items-center space-x-4"><Phone className="w-6 h-6 text-emerald-600" /><span className="text-lg">+237 650 592 874</span></div>
                <div className="flex items-center space-x-4"><Mail className="w-6 h-6 text-emerald-600" /><span className="text-lg">go2skulkamer@gmail.com</span></div>
                <div className="flex items-center space-x-4"><MapPin className="w-6 h-6 text-emerald-600" /><span className="text-lg">{t('footer.address')}</span></div>
              </div>
            </div>
            <div className="bg-emerald-600 text-white rounded-xl p-8">
              <h3 className="text-xl font-bold mb-4">{t('form.limited.title')}</h3>
              <p className="mb-4">{t('form.limited.desc')}</p>
              <div className="flex items-center space-x-2"><div className="w-3 h-3 bg-red-400 rounded-full animate-pulse"></div><span className="font-medium">{t('form.limited.status')}</span></div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.4 }} className="bg-white rounded-xl shadow-lg p-8">
            <AnimatePresence mode="wait">
              {submitStatus !== 'success' ? (
                <motion.form key="form" onSubmit={handleSubmit} className="space-y-6" exit={{ opacity: 0, y: -20 }}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div><label className="block text-sm font-medium text-gray-700 mb-2">{t('form.firstname')} *</label><input type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"/></div>
                    <div><label className="block text-sm font-medium text-gray-700 mb-2">{t('form.lastname')} *</label><input type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"/></div>
                  </div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-2">{t('form.email')} *</label><input type="email" name="email" value={formData.email} onChange={handleInputChange} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"/></div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-2">{t('form.phone')} *</label><input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} required placeholder={t('form.phone.placeholder')} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"/></div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-2">{t('form.city')} *</label><input type="text" name="city" value={formData.city} onChange={handleInputChange} required placeholder={t('form.city.placeholder')} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"/></div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-2">{t('form.level')} *</label><select name="educationLevel" value={formData.educationLevel} onChange={handleInputChange} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"><option value="">{t('form.select')}</option>{educationLevels.map(l => (<option key={l} value={l}>{t(l)}</option>))}</select></div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-2">{t('form.field')} *</label><select name="studyField" value={formData.studyField} onChange={handleInputChange} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"><option value="">{t('form.select')}</option>{studyFields.map(f => (<option key={f} value={f}>{t(f)}</option>))}</select></div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-3">{t('form.countries')} *</label><div className="grid grid-cols-2 sm:grid-cols-4 gap-3">{countries.map(c => (<label key={c} className="flex items-center space-x-2 cursor-pointer"><input type="checkbox" value={c} checked={formData.destinationCountries.includes(c)} onChange={handleCountryChange} className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500" /><span className="text-sm text-gray-700">{c}</span></label>))}</div></div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-2">{t('form.howheard')}</label><select name="howHeard" value={formData.howHeard} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"><option value="">{t('form.select')}</option>{howHeardOptions.map(o => (<option key={o} value={o}>{t(o)}</option>))}</select></div>
                  <motion.button type="submit" disabled={isSubmitting} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full bg-emerald-600 text-white py-4 px-8 rounded-lg font-bold text-lg hover:bg-emerald-700 focus:ring-4 focus:ring-emerald-300 flex items-center justify-center space-x-2 disabled:opacity-50">{isSubmitting ? (<><div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div><span>{t('form.submitting')}</span></>) : (<><Send className="w-5 h-5" /><span>{t('form.submit')}</span></>)}</motion.button>
                  {submitStatus === 'error' && (<motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center space-x-2 text-red-600 bg-red-50 p-4 rounded-lg"><AlertCircle className="w-5 h-5" /><span>{t('form.error')}</span></motion.div>)}
                </motion.form>
              ) : (
                <motion.div key="summary" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
                  <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{t('form.success.title')}</h3>
                  <p className="text-gray-600 mb-6">{t('form.success.message')}</p>
                  
                  <div ref={summaryRef} className="bg-gray-50 p-6 rounded-lg text-left mb-6 border border-gray-200">
                    <h4 className="text-xl font-bold text-gray-800 mb-4 text-center">{t('form.summary.title')}</h4>
                    <div className="space-y-2 text-sm">
                      <p><strong>{t('form.firstname')}:</strong> {formData.firstName}</p>
                      <p><strong>{t('form.lastname')}:</strong> {formData.lastName}</p>
                      <p><strong>{t('form.email')}:</strong> {formData.email}</p>
                      <p><strong>{t('form.phone')}:</strong> {formData.phone}</p>
                      <p><strong>{t('form.city')}:</strong> {formData.city}</p>
                      <p><strong>{t('form.level')}:</strong> {t(formData.educationLevel)}</p>
                      <p><strong>{t('form.field')}:</strong> {t(formData.studyField)}</p>
                      <p><strong>{t('form.countries')}:</strong> {formData.destinationCountries.join(', ')}</p>
                      <p><strong>{t('form.howheard')}:</strong> {t(formData.howHeard)}</p>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    <motion.button onClick={handleDownloadPDF} whileHover={{ scale: 1.05 }} className="w-full bg-red-500 text-white py-3 px-4 rounded-lg font-bold hover:bg-red-600 flex items-center justify-center space-x-2"><FileText className="w-5 h-5" /><span>{t('form.download.pdf')}</span></motion.button>
                    <motion.button onClick={handleDownloadWord} whileHover={{ scale: 1.05 }} className="w-full bg-blue-500 text-white py-3 px-4 rounded-lg font-bold hover:bg-blue-600 flex items-center justify-center space-x-2"><FileType className="w-5 h-5" /><span>{t('form.download.word')}</span></motion.button>
                  </div>
                  
                  <motion.a href="https://chat.whatsapp.com/Ko9Gu7Q8LgU9XuiVqL2K84?mode=ems_copy_t" target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.02 }} className="w-full bg-green-500 text-white py-4 px-8 rounded-lg font-bold text-lg hover:bg-green-600 flex items-center justify-center space-x-2">
                    <MessageSquare className="w-6 h-6" /><span>{t('form.join.whatsapp')}</span>
                  </motion.a>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default RegistrationForm;
