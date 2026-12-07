"use client";

import React from "react";
import { Landmark, Mountain, Flame, ScrollText, Banknote, Sun, FileCheck2, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export const HomeTravelGuide: React.FC = () => {
  const { language } = useLanguage();

  return (
    <section id="guide" className="py-20 bg-white">
      <div className="container-section">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <p className="section-label mb-2 text-brand-800">
              {language === "AZ"
                ? "SƏYAHƏT BƏLƏDÇİSİ"
                : language === "RU"
                ? "ПУТЕВОДИТЕЛЬ ПО СТРАНЕ"
                : language === "FR"
                ? "GUIDE DE VOYAGE"
                : language === "AR"
                ? "دليل السفر السياحي"
                : language === "DE"
                ? "REISEFÜHRER"
                : "TRAVEL GUIDE & HIGHLIGHTS"}
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-900">
              {language === "AZ"
                ? "Azərbaycanın Əsas Səyahət Bölgələri"
                : language === "RU"
                ? "Ключевые регионы и маршруты Азербайджана"
                : language === "FR"
                ? "Régions et incontournables d'Azerbaïdjan"
                : language === "AR"
                ? "أهم مناطق ومعالم أذربيجان السياحية"
                : language === "DE"
                ? "Wichtige Regionen und Höhepunkte Aserbaidschans"
                : "Key Regions & Highlights of Azerbaijan"}
            </h2>
          </div>
          <p className="text-slate-600 text-sm max-w-md leading-relaxed">
            {language === "AZ"
              ? "Xəzər sahilindəki qədim İçərişəhərdən Böyük Qafqazın qarlı zirvələrinə qədər — zəngin İpək Yolu irsi, qədim palçıq vulkanları və əfsanəvi qonaqpərvərlik sizi gözləyir."
              : language === "RU"
              ? "От жемчужины Каспия Баку до величественных вершин Большого Кавказа — древнее наследие Шелкового пути, грязевые вулканы и легендарное кавказское гостеприимство."
              : language === "FR"
              ? "Des ruelles historiques de Bakou aux sommets du Grand Caucase : patrimoine de la Route de la Soie, volcans de boue et hospitalité locale."
              : language === "AR"
              ? "من أزقة باكو التاريخية إلى قمم جبال القوقاز: تراث طريق الحرير العريق، البراكين الطينية النادرة، وكرم الضيافة الأذربيجاني الأصيل."
              : language === "DE"
              ? "Von den historischen Gassen Bakus bis zu den Gipfeln des Großen Kaukasus: Seidenstraßen-Erbe, Schlammvulkane und herzliche Gastfreundschaft."
              : "From Baku's walled Old City to Great Caucasus mountain villages — UNESCO Silk Road landmarks, active mud volcanoes, and regional cuisine."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {[
            {
              icon: Landmark,
              title: language === "AZ" ? "Qədim Bakı & Abşeron" : language === "RU" ? "Старый Баку и Апшерон" : language === "FR" ? "Bakou & Absheron" : language === "AR" ? "باكو القديمة وأبشيرون" : language === "DE" ? "Baku & Absheron" : "Baku & Absheron Heritage",
              desc: language === "AZ"
                ? "YUNESKO mirası İçərişəhər, Qız Qalası, Şirvanşahlar Sarayı və əbədi yanan Atəşgah məbədi ilə Yanardağın alovları."
                : language === "RU"
                ? "ЮНЕСКО Ичеришехер, Девичья башня, Дворец Ширваншахов, огненный храм Атешгях и горящая гора Янардаг."
                : language === "FR"
                ? "La vieille ville d'Icherisheher (UNESCO), la tour de la Vierge, le temple du feu d'Ateshgah et le mont flamboyant Yanar Dag."
                : language === "AR"
                ? "المدينة القديمة إيشري شهر المدرجة في اليونسكو، برج العذراء، قصر الشروانشاهات، ومعبد النار التاريخي أتشكاه."
                : language === "DE"
                ? "UNESCO-Altstadt Icherisheher, Jungfrauenturm, Schirwanschah-Palast, Feuertempel Ateshgah und brennender Berg Yanar Dag."
                : "Walk UNESCO-listed Icherisheher, the Maiden Tower, Shirvanshahs Palace, Ateshgah Fire Temple, and Yanar Dag burning hillside.",
            },
            {
              icon: Mountain,
              title: language === "AZ" ? "Böyük Qafqaz Zirvələri" : language === "RU" ? "Вершины Большого Кавказа" : language === "FR" ? "Montagnes du Caucase" : language === "AR" ? "قمم جبال القوقاز" : language === "DE" ? "Großer Kaukasus" : "Great Caucasus Mountains",
              desc: language === "AZ"
                ? "Şahdağın qarlı yamacları, Qəbələnin zümrüd meşələri, Nohur gölü və Lahıc sənətkarlıq kəndinin daş cığırları."
                : language === "RU"
                ? "Горнолыжные курорты Шахдага, изумрудные леса Габалы, высокогорное озеро Нохур и ремесленный поселок Лагич."
                : language === "FR"
                ? "Les pistes alpines de Shahdag, les forêts émeraude de Gabala, le lac Nohur et le village artisanal de Lahidj."
                : language === "AR"
                ? "منتجعات شاهداغ الجبلية، غابات غابالا الساحرة، بحيرة نوهور الخلابة، وقرية الحرفيين التاريخية لاهيج."
                : language === "DE"
                ? "Schneebedeckte Hänge von Shahdag, smaragdgrüne Wälder in Gabala, Nohur-See und das historische Handwerkerdorf Lahij."
                : "Ride cable cars at Shahdag, stop at Lake Nohur in Gabala, and walk the coppersmith stone lanes of highland Lahij.",
            },
            {
              icon: Flame,
              title: language === "AZ" ? "Qobustan & Palçıq Vulkanları" : language === "RU" ? "Гобустан и Вулканы" : language === "FR" ? "Gobustan & Volcans" : language === "AR" ? "غوبوستان والبراكين الطينية" : language === "DE" ? "Gobustan & Vulkane" : "Gobustan & Mud Volcanoes",
              desc: language === "AZ"
                ? "6000-dən çox qədim qayaüstü rəsm, qədim yaşayış məskənləri və dünyanın ən sıx palçıq vulkanı kompleksi."
                : language === "RU"
                ? "Более 6000 древних наскальных петроглифов ЮНЕСКО и уникальное скопление активных грязевых вулканов мира."
                : language === "FR"
                ? "Plus de 6000 pétroglyphes préhistoriques classés à l'UNESCO et le plus grand complexe de volcans de boue au monde."
                : language === "AR"
                ? "أكثر من 6000 نقش صخري أثري تعود للعصر الحجري ونصف براكين الطين النشطة في العالم بأسره."
                : language === "DE"
                ? "Über 6.000 prähistorische Felszeichnungen (UNESCO) und mehr als die Hälfte aller aktiven Schlammvulkane der Erde."
                : "See 6,000+ prehistoric UNESCO rock carvings and active bubbling mud volcanoes along the Caspian coast.",
            },
            {
              icon: ScrollText,
              title: language === "AZ" ? "İpək Yolu & Şəki Xirqəsi" : language === "RU" ? "Шелковый путь и Шеки" : language === "FR" ? "Route de la Soie & Sheki" : language === "AR" ? "طريق الحرير وقصر شاكي" : language === "DE" ? "Seidenstraße & Sheki" : "Silk Road & Sheki",
              desc: language === "AZ"
                ? "Məşhur Şəki Xan Sarayının şəbəkə pəncərələri, tarixi karvansaralar, paxlava və ənənəvi ipəkçilik mərkəzləri."
                : language === "RU"
                ? "Дворец шекинских ханов с витражами шебеке, караван-сараи XVII века, местная пахлава и шелкоткачество."
                : language === "FR"
                ? "Le somptueux palais des Khans de Sheki avec ses vitraux shebeke, ses caravansérails médiévaux et sa soie raffinée."
                : language === "AR"
                ? "قصر خانات شاكي الشهير بزجاج الشبيكة الملون بدون مسامير، الخانات الأثرية، وصناعة الحرير والحلويات التقليدية."
                : language === "DE"
                ? "Der Palast der Khane von Sheki mit filigranen Shebeke-Fenstern, mittelalterliche Karawansereien und edle Seide."
                : "Visit the 18th-century Sheki Khans Palace with stained-glass shebeke windows, stone caravanserais, and local halva workshops.",
            },
          ].map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="rounded-2xl bg-slate-50 border border-slate-200/80 p-5 flex flex-col justify-between transition-colors duration-200 hover:bg-surface-sky hover:border-sky-200"
              >
                <div>
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-800/10 text-brand-800">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="font-display text-lg font-bold text-slate-900 mb-2">{p.title}</p>
                  <p className="text-xs text-slate-600 leading-relaxed">{p.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl p-6 sm:p-8 bg-brand-800 text-white shadow-card">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent-400">
                <Banknote className="h-3.5 w-3.5 shrink-0" />
                {language === "AZ" ? "Valyuta & Ödəniş" : language === "RU" ? "Валюта и карты" : language === "FR" ? "Monnaie" : language === "AR" ? "العملة والبطاقات" : language === "DE" ? "Währung" : "Currency & Cards"}
              </span>
              <p className="text-xs text-white/80 mt-1.5 leading-relaxed">Azerbaijani Manat (AZN). Visa and Mastercard are widely accepted in hotels, restaurants, and malls across Baku.</p>
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent-400">
                <Sun className="h-3.5 w-3.5 shrink-0" />
                {language === "AZ" ? "Ən Yaxşı Mövsüm" : language === "RU" ? "Лучший сезон" : language === "FR" ? "Meilleure saison" : language === "AR" ? "أفضل أوقات الزيارة" : language === "DE" ? "Beste Reisezeit" : "Best Travel Season"}
              </span>
              <p className="text-xs text-white/80 mt-1.5 leading-relaxed">Spring (April–June) for mild walking weather; Autumn (September–November) for wine harvest and mountain foliage.</p>
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent-400">
                <FileCheck2 className="h-3.5 w-3.5 shrink-0" />
                {language === "AZ" ? "ASAN e-Viza" : language === "RU" ? "Электронная виза" : language === "FR" ? "e-Visa officiel" : language === "AR" ? "التأشيرة الإلكترونية" : language === "DE" ? "e-Visum" : "Official e-Visa"}
              </span>
              <p className="text-xs text-white/80 mt-1.5 leading-relaxed">Citizens from 95+ countries can obtain an official ASAN electronic visa online in 3 hours (urgent) or 3 business days.</p>
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent-400">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                {language === "AZ" ? "Qonaqpərvərlik & Təhlükəsizlik" : language === "RU" ? "Безопасность и чай" : language === "FR" ? "Hospitalité & Sécurité" : language === "AR" ? "الضيافة والأمان" : language === "DE" ? "Gastfreundschaft" : "Safety & Hospitality"}
              </span>
              <p className="text-xs text-white/80 mt-1.5 leading-relaxed">Baku and regional routes are safe for solo and family travelers, with welcoming local tea houses in every town.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
