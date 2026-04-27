// Shared property data used across the app
// This is the single source of truth for all kos listings

const kosData = [
  {
    id: 1,
    title: 'Kos Ampera Indah',
    location: 'Ilir Barat I, Palembang',
    fullAddress: 'Jl. Kapten A. Rivai, Ilir Barat I, Palembang, Sumatera Selatan',
    rating: '4.8',
    price: '1.500.000',
    priceNum: 1500000,
    facilities: ['wifi', 'ac_unit', 'shower'],
    facilityLabels: ['WiFi Cepat', 'AC Dingin', 'Kamar Mandi Dalam'],
    status: 'Tersedia',
    category: 'Kos Putri',
    owner: {
      name: 'Ibu Sari',
      since: '2022',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=60'
    },
    description: [
      'Kos Ampera Indah menawarkan hunian nyaman dan bersih di kawasan strategis Ilir Barat I, Palembang. Dengan desain modern dan fasilitas lengkap, kos ini ideal untuk mahasiswi dan pekerja wanita.',
      'Lokasi sangat dekat dengan Jembatan Ampera dan pusat kota Palembang. Akses mudah ke kampus UNSRI, rumah sakit, dan pusat perbelanjaan. Lingkungan aman dengan penjaga keamanan 24 jam.'
    ],
    security: ['Keamanan 24 Jam dengan CCTV', 'Pembersihan kamar 2x seminggu'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBPob03YOS_DNAxBQgNkYjnEQOtW6K3sgCp-jOw-Q4aWfw8Ua-X-zSLl_HfIXHK-YfiidXHqIIO1WRsb31GyBRMWtukjifQfpwZ5DgXyLV1r27LgDkfhaDmyAcRQcCWMcRXUEq4j7LDz8NbAfZrglMjLDbO5p8OV2niXskFGeoSO4oftO7_y89IJ-8W54ECso2xlQWIHQRVLtzEzYF1P5hp-ijqkcAf9Kxn05wdy1zq5wzpa7k3mlbGI2sTuJsc-Y_xCYEdbEeHlNb',
    galleryImages: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDBPob03YOS_DNAxBQgNkYjnEQOtW6K3sgCp-jOw-Q4aWfw8Ua-X-zSLl_HfIXHK-YfiidXHqIIO1WRsb31GyBRMWtukjifQfpwZ5DgXyLV1r27LgDkfhaDmyAcRQcCWMcRXUEq4j7LDz8NbAfZrglMjLDbO5p8OV2niXskFGeoSO4oftO7_y89IJ-8W54ECso2xlQWIHQRVLtzEzYF1P5hp-ijqkcAf9Kxn05wdy1zq5wzpa7k3mlbGI2sTuJsc-Y_xCYEdbEeHlNb',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCuAe-nGwDL6rc3vmkwz5DmAWsjkDt7pT2_XSrMs6BiSUrDs3fp1TSUcsg7g6Cojbot8HclbPnflz70au4iWy5V9k7xSTPfAtrLdexdk_gPOeCM8-PYoSfaovkXaeOhWZsGKRj60ptxFnm4eaqfwLJXxyB18YNQv7eaEWbqiZkUaMOm38EYaqYKheY99xawAH2lSkDhOPCf2SDnSYQPLcSM-ndS6XofWTqdVsDU2-Nq4MQR-8NGn-OdR0pT6_3QvmoFQu-xrRMshoDF',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDdbThcIIdNJvomv8xjJbVAoLlgEbxn91yJITKBLNI5QyHsGI-Id2n497_6synMzHTYgZKzjIeGzkvF2J8hJIUgCNbAZDimM5rfziyQACaHzfoTzADW7sDhh6hEE2s29w8jVFkETfWFkdIZ7irH_WUiDLLBIVZQW_2ZopTmc2e31KKPIg4QXen7XMupSuZhDrvBPVaE4YijkTS-sJSe4q7DfUA5KyeRWw9FK-BtPphQrVCuMlDeeRlFdmlTFgTo6rz90BWI1eX8PuKv'
    ]
  },
  {
    id: 2,
    title: 'Signature Residence',
    location: 'Jakabaring, Palembang',
    fullAddress: 'Jl. Gubernur H.A. Bastari, Jakabaring, Palembang, Sumatera Selatan',
    rating: '4.9',
    price: '2.200.000',
    priceNum: 2200000,
    facilities: ['wifi', 'ac_unit', 'directions_car'],
    facilityLabels: ['WiFi Cepat', 'AC Dingin', 'Parkir Luas'],
    status: 'Tersedia',
    category: 'Campuran',
    owner: {
      name: 'Pak Hendra',
      since: '2020',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&auto=format&fit=crop&q=60'
    },
    description: [
      'Signature Residence adalah hunian premium di kawasan Jakabaring dengan konsep modern minimalis. Setiap kamar dilengkapi furnitur berkualitas tinggi dan pemandangan kota yang menakjubkan.',
      'Terletak di area Jakabaring Sport City, dekat dengan berbagai fasilitas olahraga dan rekreasi. Akses mudah ke jalan tol dan transportasi umum. Cocok untuk profesional muda yang menginginkan gaya hidup aktif.'
    ],
    security: ['Keamanan 24 Jam dengan CCTV', 'Akses kartu digital'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBeURusql9eTbEntZVqJUssANfRdgGDAjXXr6o_fdsjl1i2-V4yy56Hzc9HJQ_3LS7_Jywnej3nVRaHUltyW35a8eG5qfZKJ7zIh5MSdCkB_7-8tulANx4R1wCWXn4j7lEWwHJ-waYfwV9HyZfqNf-7luqACxQULtPtHHbsKyffFt6DPfDGHOTfWsHMjyIgHCDhjJvQzQQKmzWCGAObeodPd0hlG5DDIl4kGvJRTTU4YcnyWD-2DrbtFGgVeibhvwCiKTImvqah1CUF',
    galleryImages: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBeURusql9eTbEntZVqJUssANfRdgGDAjXXr6o_fdsjl1i2-V4yy56Hzc9HJQ_3LS7_Jywnej3nVRaHUltyW35a8eG5qfZKJ7zIh5MSdCkB_7-8tulANx4R1wCWXn4j7lEWwHJ-waYfwV9HyZfqNf-7luqACxQULtPtHHbsKyffFt6DPfDGHOTfWsHMjyIgHCDhjJvQzQQKmzWCGAObeodPd0hlG5DDIl4kGvJRTTU4YcnyWD-2DrbtFGgVeibhvwCiKTImvqah1CUF',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCuAe-nGwDL6rc3vmkwz5DmAWsjkDt7pT2_XSrMs6BiSUrDs3fp1TSUcsg7g6Cojbot8HclbPnflz70au4iWy5V9k7xSTPfAtrLdexdk_gPOeCM8-PYoSfaovkXaeOhWZsGKRj60ptxFnm4eaqfwLJXxyB18YNQv7eaEWbqiZkUaMOm38EYaqYKheY99xawAH2lSkDhOPCf2SDnSYQPLcSM-ndS6XofWTqdVsDU2-Nq4MQR-8NGn-OdR0pT6_3QvmoFQu-xrRMshoDF',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDdbThcIIdNJvomv8xjJbVAoLlgEbxn91yJITKBLNI5QyHsGI-Id2n497_6synMzHTYgZKzjIeGzkvF2J8hJIUgCNbAZDimM5rfziyQACaHzfoTzADW7sDhh6hEE2s29w8jVFkETfWFkdIZ7irH_WUiDLLBIVZQW_2ZopTmc2e31KKPIg4QXen7XMupSuZhDrvBPVaE4YijkTS-sJSe4q7DfUA5KyeRWw9FK-BtPphQrVCuMlDeeRlFdmlTFgTo6rz90BWI1eX8PuKv'
    ]
  },
  {
    id: 3,
    title: 'Griya Musi Modern',
    location: 'Sako, Palembang',
    fullAddress: 'Jl. Sako Baru, Sako, Palembang, Sumatera Selatan',
    rating: '4.5',
    price: '1.200.000',
    priceNum: 1200000,
    facilities: ['wifi', 'ac_unit'],
    facilityLabels: ['WiFi Cepat', 'AC Dingin'],
    status: 'Penuh',
    category: '',
    owner: {
      name: 'Ibu Ratna',
      since: '2023',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=60'
    },
    description: [
      'Griya Musi Modern menawarkan hunian terjangkau dengan fasilitas memadai di kawasan Sako. Desain sederhana namun bersih dan nyaman untuk ditinggali.',
      'Lokasi dekat dengan pasar tradisional dan pusat kuliner Palembang. Akses transportasi umum mudah dijangkau. Lingkungan tenang dan asri, cocok bagi mahasiswa yang mencari ketenangan.'
    ],
    security: ['Penjaga Malam', 'Pagar keliling'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAkOTu3kLPBaqZlEGQAJHFMVOyLrf3CH3BPr09wHwEi_D7AszIroA87lqnjjvL92XW1_OlWwRr-nowMDcNTN9CpisYlN42iOZw2Ev6rdbfb9jcJ88Jk9mG6m6zA0pQR6eNSWj_4ijrNetCuiu_2AVR-Z-FIDst46LzZBEN9LXbl5U7qpAmMgCmwOze-nAo_n4xjKveEAQTihXY5sxKxMVDMh4WlYmYqDZpvqEf19ai6-l9u-FjqYzLdASbORo64XC-9hKzMEH4qzHsi',
    galleryImages: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAkOTu3kLPBaqZlEGQAJHFMVOyLrf3CH3BPr09wHwEi_D7AszIroA87lqnjjvL92XW1_OlWwRr-nowMDcNTN9CpisYlN42iOZw2Ev6rdbfb9jcJ88Jk9mG6m6zA0pQR6eNSWj_4ijrNetCuiu_2AVR-Z-FIDst46LzZBEN9LXbl5U7qpAmMgCmwOze-nAo_n4xjKveEAQTihXY5sxKxMVDMh4WlYmYqDZpvqEf19ai6-l9u-FjqYzLdASbORo64XC-9hKzMEH4qzHsi',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCuAe-nGwDL6rc3vmkwz5DmAWsjkDt7pT2_XSrMs6BiSUrDs3fp1TSUcsg7g6Cojbot8HclbPnflz70au4iWy5V9k7xSTPfAtrLdexdk_gPOeCM8-PYoSfaovkXaeOhWZsGKRj60ptxFnm4eaqfwLJXxyB18YNQv7eaEWbqiZkUaMOm38EYaqYKheY99xawAH2lSkDhOPCf2SDnSYQPLcSM-ndS6XofWTqdVsDU2-Nq4MQR-8NGn-OdR0pT6_3QvmoFQu-xrRMshoDF',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDdbThcIIdNJvomv8xjJbVAoLlgEbxn91yJITKBLNI5QyHsGI-Id2n497_6synMzHTYgZKzjIeGzkvF2J8hJIUgCNbAZDimM5rfziyQACaHzfoTzADW7sDhh6hEE2s29w8jVFkETfWFkdIZ7irH_WUiDLLBIVZQW_2ZopTmc2e31KKPIg4QXen7XMupSuZhDrvBPVaE4YijkTS-sJSe4q7DfUA5KyeRWw9FK-BtPphQrVCuMlDeeRlFdmlTFgTo6rz90BWI1eX8PuKv'
    ]
  }
]

// Helper function to find a kos by ID
export const getKosById = (id) => {
  return kosData.find(kos => kos.id === parseInt(id)) || null
}

export default kosData
