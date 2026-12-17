/**
 * Photos fournies par le client le 17 décembre 2026 (tirages d'une vidéo
 * tournée au drone et au sol). Les textes alternatifs et légendes décrivent
 * uniquement ce qui est visible : pas de lieu précis nommé, pas de matériel,
 * de certification ni de compétence supposés. Les plaques minéralogiques
 * lisibles ont été floutées avant publication.
 */
export type GalleryPhoto = {
  src: string;
  width: number;
  height: number;
  fr: { alt: string; caption: string };
  ar: { alt: string; caption: string };
};

export type LocalizedPhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

const size = { width: 1600, height: 900 } as const;

export const galleryPhotos = {
  giratoire: {
    src: "/photos/tetouan-giratoire.jpg",
    ...size,
    fr: {
      alt: "Vue aérienne d’un carrefour à giratoire urbain : voitures, bus vert et palmiers.",
      caption: "Vue aérienne de la ville, prise au-dessus d’un carrefour à giratoire.",
    },
    ar: {
      alt: "منظر جوي لدوّار حضري: سيارات وحافلة خضراء ونخيل.",
      caption: "منظر جوي للمدينة فوق دوّار.",
    },
  },
  avenue: {
    src: "/photos/tetouan-avenue-aerienne.jpg",
    ...size,
    fr: {
      alt: "Vue aérienne d’une avenue bordée d’immeubles blancs et de palmiers.",
      caption: "Vue aérienne d’une avenue urbaine, bordée d’immeubles blancs et de palmiers.",
    },
    ar: {
      alt: "منظر جوي لشارع تحيط به عمارات بيضاء ونخيل.",
      caption: "منظر جوي لشارع تحيط به عمارات بيضاء ونخيل.",
    },
  },
  carrefour: {
    src: "/photos/tetouan-carrefour-aerien.jpg",
    ...size,
    fr: {
      alt: "Vue aérienne d’un carrefour animé : voitures, taxis, vans et station-service.",
      caption: "Vue aérienne d’un carrefour animé : voitures, taxis, vans et station-service.",
    },
    ar: {
      alt: "منظر جوي لملتقى طرق مزدحم: سيارات وسيارات أجرة وشاحنات صغيرة ومحطة وقود.",
      caption: "منظر جوي لملتقى طرق في المدينة.",
    },
  },
  ambulanceAgence: {
    src: "/photos/ambulance-devant-agence.jpg",
    ...size,
    fr: {
      alt: "Ambulance TAMUDA INJAD stationnée devant les locaux de l’entreprise, à Tétouan.",
      caption: "Ambulance TAMUDA INJAD devant les locaux de l’entreprise, à Tétouan.",
    },
    ar: {
      alt: "سيارة إسعاف تابعة لـ TAMUDA INJAD أمام مقر الشركة بتطوان.",
      caption: "سيارة إسعاف TAMUDA INJAD أمام مقر الشركة.",
    },
  },
  conducteur: {
    src: "/photos/conducteur-ambulance.jpg",
    ...size,
    fr: {
      alt: "Conducteur en tenue TAMUDA INJAD au volant d’une ambulance.",
      caption: "Conducteur en tenue TAMUDA INJAD au volant d’une ambulance.",
    },
    ar: {
      alt: "سائق بزي TAMUDA INJAD داخل قمرة سيارة إسعاف.",
      caption: "سائق من الفريق في قمرة القيادة.",
    },
  },
  cortege: {
    src: "/photos/cortege-ambulances-aerien.jpg",
    ...size,
    fr: {
      alt: "Vue aérienne d’une file d’ambulances TAMUDA INJAD dans une rue de la ville.",
      caption: "Vue aérienne d’une file d’ambulances TAMUDA INJAD dans une rue de la ville.",
    },
    ar: {
      alt: "منظر جوي لصف من سيارات إسعاف TAMUDA INJAD في شارع.",
      caption: "سيارات إسعاف TAMUDA INJAD في شارع، منظر جوي.",
    },
  },
  equipe: {
    src: "/photos/equipe-et-ambulances.jpg",
    ...size,
    fr: {
      alt: "Quatre ambulances TAMUDA INJAD alignées devant les locaux, quatre membres d’équipe en tenue.",
      caption: "Quatre ambulances TAMUDA INJAD alignées, quatre membres d’équipe en tenue.",
    },
    ar: {
      alt: "أربع سيارات إسعاف لـ TAMUDA INJAD مصطفة وأربعة من أعضاء الفريق بزيّهم.",
      caption: "السيارات والفريق أمام المقر.",
    },
  },
  agenceAerienne: {
    src: "/photos/agence-vue-aerienne.jpg",
    ...size,
    fr: {
      alt: "Vue aérienne des locaux de TAMUDA INJAD et des ambulances stationnées devant.",
      caption: "Vue aérienne des locaux de TAMUDA INJAD et des ambulances stationnées devant.",
    },
    ar: {
      alt: "منظر جوي لمقر TAMUDA INJAD وسيارات الإسعاف المتوقفة أمامه.",
      caption: "المقر وسيارات الإسعاف، منظر جوي.",
    },
  },
  brancard: {
    src: "/photos/brancard-ambulance.jpg",
    ...size,
    fr: {
      alt: "Membre d’équipe TAMUDA INJAD ouvrant l’arrière d’une ambulance ; brancard visible à l’intérieur, sans patient.",
      caption: "Membre d’équipe TAMUDA INJAD ouvrant l’arrière d’une ambulance ; brancard visible, sans patient.",
    },
    ar: {
      alt: "عضو من فريق TAMUDA INJAD يفتح باب سيارة إسعاف من الخلف؛ حِمالة ظاهرة بالداخل دون مريض.",
      caption: "فتح الباب الخلفي لسيارة الإسعاف؛ الحِمالة فارغة.",
    },
  },
  marquageArabe: {
    src: "/photos/ambulance-marquage-arabe.jpg",
    ...size,
    fr: {
      alt: "Membre d’équipe en tenue devant une ambulance TAMUDA INJAD portant un marquage en arabe.",
      caption: "Membre d’équipe en tenue devant une ambulance TAMUDA INJAD au marquage en arabe.",
    },
    ar: {
      alt: "عضو من الفريق بزيّ TAMUDA INJAD أمام سيارة إسعاف تحمل كتابة بالعربية.",
      caption: "سيارة إسعاف TAMUDA INJAD وكتابتها بالعربية.",
    },
  },
} satisfies Record<string, GalleryPhoto>;

export const homeGalleryFr: GalleryPhoto[] = [
  galleryPhotos.agenceAerienne,
  galleryPhotos.cortege,
  galleryPhotos.equipe,
  galleryPhotos.brancard,
  galleryPhotos.conducteur,
  galleryPhotos.giratoire,
];

export const homeGalleryAr: GalleryPhoto[] = [
  galleryPhotos.marquageArabe,
  galleryPhotos.agenceAerienne,
  galleryPhotos.cortege,
  galleryPhotos.equipe,
  galleryPhotos.brancard,
  galleryPhotos.carrefour,
];

export const aboutGalleryFr: GalleryPhoto[] = [
  galleryPhotos.equipe,
  galleryPhotos.agenceAerienne,
  galleryPhotos.ambulanceAgence,
  galleryPhotos.brancard,
  galleryPhotos.conducteur,
  galleryPhotos.marquageArabe,
];

export const zoneGalleryFr: GalleryPhoto[] = [
  galleryPhotos.giratoire,
  galleryPhotos.avenue,
  galleryPhotos.carrefour,
  galleryPhotos.agenceAerienne,
];

/** Traduit une liste de photos dans la langue demandée, pour le carrousel. */
export function localizedPhotos(photos: readonly GalleryPhoto[], lang: "fr" | "ar"): LocalizedPhoto[] {
  return photos.map((photo) => ({
    src: photo.src,
    width: photo.width,
    height: photo.height,
    alt: photo[lang].alt,
    caption: photo[lang].caption,
  }));
}
