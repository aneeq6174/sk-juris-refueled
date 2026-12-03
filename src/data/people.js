const partnerImages = import.meta.glob('../team/Partners/*.{png,jpg,jpeg,PNG,JPG,JPEG}', {
  eager: true,
});
const regionalPartnerImages = import.meta.glob('../team/Regional Partners/*.{png,jpg,jpeg,PNG,JPG,JPEG}', {
  eager: true,
});
const teamImages = import.meta.glob('../team/*.{png,jpg,jpeg,PNG,JPG,JPEG}', {
  eager: true,
});

function getImageUrl(imageModules, fileBasename) {
  const normalize = (filename) =>
    filename
      .replace(/\.[^.]+$/, '')
      .normalize('NFKC')
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '');
  const expectedBasename = normalize(fileBasename);
  const entry = Object.entries(imageModules).find(([path]) =>
    normalize(path.slice(path.lastIndexOf('/') + 1)) === expectedBasename
  );
  return entry ? entry[1].default : null;
}

export const seniorPartners = [
  {
    slug: 'sheikh-khurram-shehzad',
    name: 'Sheikh Khurram Abbas',
    designation: 'Founder · Advocate High Court',
    filename: 'Sheikh Khurram Shehzad-Founder.jpeg',
    hasProfile: true,
  },
  {
    slug: 'naghmana-shehzadi',
    name: 'Barrister Naghmana Shehzadi',
    designation: 'Barrister-at-Law · Advocate High Court',
    filename: 'Naghmana Shehzadi - Senior Advocate High Court.jpeg',
    hasProfile: true,
  },
  {
    slug: 'nisar-safdar-naqvi',
    name: 'Syed Nisar Safdar Naqvi',
    designation: 'Advocate Supreme Court',
    filename: 'Nisar Safdar Naqvi-Advocate Supreme Court.jpeg',
    hasProfile: true,
  },
].map((partner) => ({
  ...partner,
  image: getImageUrl(partnerImages, partner.filename),
}));

export const partners = [
  {
    slug: 'syed-taqi-abbas',
    name: 'Barrister Syed Taqi Abbas',
    designation: 'Barrister-at-Law · Advocate High Court',
    filename: 'Syed Taqi Abbas-Advocate High Court.jpeg',
    hasProfile: true,
  },
  {
    slug: 'waqas-kasuri',
    name: 'Waqas Mahmood Kasuri',
    designation: 'Advocate High Court',
    filename: 'Waqas Kasuri-Advocate High Court.jpeg',
    hasProfile: true,
  },
  {
    slug: 'naeem-abbas',
    name: 'Naeem Abbas',
    designation: 'Consultant in Taxation and Accounts',
    filename: 'Naeem Abbas-Accounts and Taxation Consultant.jpeg',
    hasProfile: false,
  },
].map((partner) => ({
  ...partner,
  image: getImageUrl(partner.filename.includes('Naeem') ? teamImages : partnerImages, partner.filename),
}));

export const regionalPartners = [
  {
    slug: 'syed-asad-ali-shah',
    name: 'Syed Asad Ali Shah',
    designation: 'Advocate High Court',
    region: 'Islamabad',
    filename: 'Syed Asad Ali Shah-Advocate High Court-Coporate and Tax Law Specialist.jpeg',
    hasProfile: false,
  },
  {
    slug: 'zeeshan-ahmad',
    name: 'Zeeshan Ahmad',
    region: 'Karachi',
    designation: 'Advocate High Court',
    filename: 'Zeeshan Ahmad-Karachi.jpeg',
    hasProfile: true,
  },
  {
    slug: 'barkat-ullah-khan',
    name: 'Barkatullah Khan',
    region: 'Peshawar',
    designation: 'Advocate High Court',
    filename: 'Barkat Ullah Khan-Peshawar.jpeg',
    hasProfile: true,
  },
  {
    slug: 'agha-nasir-ali',
    name: 'Agha Nasir Ali',
    region: 'Quetta',
    designation: 'Advocate High Court',
    filename: 'Agha Nisar Ali - Adocate high court.png',
    hasProfile: false,
  },
  {
    slug: 'gohar-zaman',
    name: 'Gohar Zaman Malik',
    region: 'USA',
    designation: 'Juror Doctor (JD), USA',
    filename: 'Gohar Zaman -Vergenia USA.jpeg',
    hasProfile: true,
  },
  {
    slug: 'syed-zahid-ali-kirmani',
    name: 'Syed Zahid Ali Kirmani',
    designation: 'Advocate · Member, New York Bar Association, USA',
    region: 'USA',
    filename: 'Syed Zahid Ali Kirmani.jpeg',
    hasProfile: false,
  },
  {
    slug: 'madiha-latif',
    name: 'Madiha Lateef',
    designation: 'Advocate',
    region: 'UAE',
    filename: 'Madiha Latif-Reigonal Partner.jpeg',
    hasProfile: true,
  },
].map((partner) => ({
  ...partner,
  image: getImageUrl(
    partner.slug === 'syed-asad-ali-shah' ? teamImages : regionalPartnerImages,
    partner.filename
  ),
}));

function parseTeamMember(filename, image) {
  const nameWithoutExtension = filename.replace(/\.[^.]+$/, '');
  const withoutOrderNumber = nameWithoutExtension.replace(/^\d+\s*-\s*/, '');
  const [rawName, ...designationParts] = withoutOrderNumber.split(/\s*-\s*/);
  let name = rawName.trim();
  let designation = designationParts.join(' · ').trim();

  if (/\s+Advocate$/i.test(name) && /^High Court\b/i.test(designation)) {
    name = name.replace(/\s+Advocate$/i, '').trim();
    designation = `Advocate ${designation}`;
  }

  designation = designation
    .replace(/^\(([^)]+)\)\s*/, '$1 · ')
    .replace(/\bhigh court\b/gi, 'High Court')
    .replace(/\badvocate\b/gi, 'Advocate')
    .replace(/\battorney at law\b/gi, 'Attorney at Law')
    .replace(/\bcoporate\b/gi, 'Corporate');

  return {
    name,
    designation: designation || 'Team Member',
    filename,
    image,
  };
}

const excludedAssociateFiles = [
  'team hero',
  'sheikh khurram',
  'khurram shehzad',
  'syed asad ali shah',
  'naeem abbas',
];

const haseebAssociate = Object.entries(teamImages)
  .find(([path]) => /haseeb ahmad/i.test(path));

export const teamMembers = Object.entries(teamImages)
  .filter(([path]) => !/team hero/i.test(path))
  .filter(([path]) => !excludedAssociateFiles.some((name) => path.toLowerCase().includes(name)))
  .filter(([path]) => !/haseeb ahmad/i.test(path))
  .map(([path, module]) => {
    const filename = path.slice(path.lastIndexOf('/') + 1);
    const member = parseTeamMember(filename, module.default);

    if (/afsheen/i.test(filename)) {
      member.name = 'Afsheen Zafar';
    }

    if (/rana waheed/i.test(filename)) {
      member.name = 'Rana Waheed Ahmad';
    }

    member.designation = 'Advocate High Court';
    return member;
  })
  .sort((a, b) => {
    const getOrder = (filename) => {
      const match = filename.match(/^(\d+)\s*-/);
      return match ? Number(match[1]) : Number.MAX_SAFE_INTEGER;
    };

    return getOrder(a.filename) - getOrder(b.filename) || a.name.localeCompare(b.name);
  })
  .concat(
    haseebAssociate
      ? [{
          name: 'Haseeb Ahmad',
          designation: 'Paralegal Associate',
          filename: haseebAssociate[0].slice(haseebAssociate[0].lastIndexOf('/') + 1),
          image: haseebAssociate[1].default,
        }]
      : []
  );
