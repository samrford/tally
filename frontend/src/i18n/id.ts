// Tally's UI text in Bahasa Indonesia. Same shape as the English in en.ts.

import type { Messages } from '@/i18n/en'

export const indonesian: Messages = {
  common: {
    cancel: 'Batal',
    save: 'Simpan',
    add: 'Tambah',
    edit: 'Ubah',
    delete: 'Hapus',
    close: 'Tutup',
    done: 'Selesai',
    loading: 'Memuat…',
    dashboard: 'Beranda',
  },

  theme: {
    light: 'Terang',
    dark: 'Gelap',
    system: 'Sistem',
    current: (theme) => `Tema: ${theme}`,
    switch: (theme) => `Tema: ${theme} (klik untuk ganti)`,
  },

  language: {
    label: 'Bahasa',
  },

  authForm: {
    continueWith: (provider) => `Lanjutkan dengan ${provider}`,
    orWithEmail: 'Atau dengan email',
    email: 'Email',
    emailPlaceholder: 'nama@contoh.com',
    password: 'Kata sandi',
  },

  authErrors: {
    invalid_credentials: 'Email atau kata sandi salah.',
    email_not_confirmed:
      'Email Anda belum dikonfirmasi. Buka tautan yang kami kirim ke email Anda.',
    user_already_exists: 'Sudah ada akun dengan email ini.',
    email_exists: 'Sudah ada akun dengan email ini.',
    weak_password: 'Kata sandi terlalu lemah.',
    email_address_invalid: 'Alamat email tidak valid.',
    over_email_send_rate_limit:
      'Terlalu banyak email terkirim. Coba lagi dalam beberapa menit.',
    over_request_rate_limit: 'Terlalu banyak percobaan. Coba lagi nanti.',
  },

  login: {
    title: 'Selamat datang kembali',
    description: 'Masuk untuk mencatat keuangan Anda',
    submit: 'Masuk',
    noAccount: 'Belum punya akun?',
    signUp: 'Daftar',
  },

  signup: {
    title: 'Buat akun Anda',
    description: 'Mulai dalam hitungan detik',
    checkEmailTitle: 'Cek email Anda',
    checkEmailDescription: (email) =>
      `Kami telah mengirim tautan konfirmasi ke ${email}.`,
    submit: 'Buat akun',
    haveAccount: 'Sudah punya akun?',
    signIn: 'Masuk',
  },

  authCallback: {
    failed: 'Proses masuk tidak selesai',
    timeout:
      'Sesi tidak pernah terbentuk. Kemungkinan besar URL pengalihan tidak ada di daftar izin Supabase, atau cookie di .samford.uk tidak tersimpan. Periksa konsol browser dan tab Application > Cookies.',
    backToLogin: 'Kembali ke halaman masuk',
  },

  unlock: {
    title: 'Buka kunci Tally',
    description: 'Masukkan frasa sandi data Anda untuk melihat keuangan Anda.',
    passphrase: 'Frasa sandi',
    wrongPassphrase: 'Frasa sandi salah. Coba lagi.',
    submit: 'Buka kunci',
  },

  setupPassphrase: {
    title: 'Buat frasa sandi data Anda',
    description:
      'Frasa sandi ini mengenkripsi semua yang Anda simpan di Tally. Ini terpisah dari login Anda.',
    warningTitle: 'Catat di tempat yang aman.',
    warningBody:
      'Jika Anda lupa, data Anda tidak dapat dipulihkan. Data Anda dienkripsi end-to-end, jadi pengembang pun tidak bisa mengaksesnya. Tidak ada cara untuk mengatur ulang.',
    passphrase: 'Frasa sandi',
    passphrasePlaceholder: (min) => `Minimal ${min} karakter`,
    confirm: 'Konfirmasi frasa sandi',
    confirmPlaceholder: 'Ketik sekali lagi',
    submit: 'Lanjutkan',
    tooShort: (min) => `Frasa sandi minimal ${min} karakter`,
    mismatch: 'Frasa sandi tidak cocok',
    saveFailed: 'Tidak dapat menyimpan frasa sandi. Silakan coba lagi.',
  },

  directions: {
    out: 'Pengeluaran',
    in: 'Pemasukan',
  },

  dashboard: {
    signedInAs: (email) => `Masuk sebagai ${email}`,
    signOut: 'Keluar',
    savings: 'Tabungan',
    pension: 'Pensiun',
    comingSoon: 'Segera hadir',
    pendingEstimates: () => 'perkiraan perlu diperbarui',
    salaryCalculatorDescription:
      'Hitung gaji bersih dari gaji kotor, pensiun, dan potongan lain — lalu simpan sebagai pemasukan rutin.',
    ukPaye: 'PAYE UK',
  },

  currency: {
    mainCurrency: 'Mata uang utama',
    mainCurrencyHint: 'Total ditampilkan dalam mata uang ini',
    mainCurrencySaveFailed: 'Tidak dapat menyimpan mata uang utama Anda',
    currency: 'Mata uang',
    rupiahHint: 'Rupiah bulat, misalnya 1500000 atau 1.500.000',
    rateFailed: 'Tidak dapat mengambil kurs, jadi total belum bisa ditampilkan.',
    rateLoading: 'Mengambil kurs…',
    convertedAt: (rate, date) => `Kurs konversi £1 = ${rate} (ECB, ${date})`,
  },

  categories: {
    rent: 'Sewa',
    bills: 'Tagihan',
    loans: 'Cicilan',
    food: 'Makanan',
    fun: 'Hiburan',
    other: 'Lainnya',
    salary: 'Gaji',
    freelance: 'Freelance',
    bonus: 'Bonus',
    dividend: 'Dividen',
    refund: 'Refund',
    gift: 'Hadiah',
  },

  frequency: {
    weekly: 'Mingguan',
    fortnightly: 'Dua mingguan',
    everyWeeks: (weeks) => `Setiap ${weeks} minggu`,
    monthly: 'Bulanan',
    yearly: 'Tahunan',
    everyMonths: (months) => `Setiap ${months} bulan`,
  },

  flows: {
    previousMonth: 'Bulan sebelumnya',
    nextMonth: 'Bulan berikutnya',
    selectMonth: 'Pilih bulan',
    today: 'Bulan ini',
    monthTotal: (month) => `Total ${month}`,
    byCategory: 'Per kategori',
    recurring: 'Rutin',
    addRecurring: 'Tambah rutin',
    nothingRecurring: 'Tidak ada yang rutin bulan ini.',
    oneOffs: (month) => `Satu kali (${month})`,
    addOneOff: 'Tambah satu kali',
    noOneOffs: (month) => `Tidak ada transaksi satu kali di ${month}.`,
    unsavedChanges: 'Ada perubahan yang belum disimpan. Buang perubahan ini?',
    deleteRecurring: {
      in: (name) => `Hapus pemasukan rutin "${name}"?`,
      out: (name) => `Hapus pengeluaran rutin "${name}"?`,
    },
    deleteOneOff: (name) => `Hapus "${name}"?`,
    addRecurringTitle: {
      in: 'Tambah pemasukan rutin',
      out: 'Tambah pengeluaran rutin',
    },
    editRecurringTitle: {
      in: 'Ubah pemasukan rutin',
      out: 'Ubah pengeluaran rutin',
    },
    addOneOffTitle: {
      in: 'Tambah pemasukan satu kali',
      out: 'Tambah pengeluaran satu kali',
    },
    editOneOffTitle: {
      in: 'Ubah pemasukan satu kali',
      out: 'Ubah pengeluaran satu kali',
    },
    aboutEstimate: 'Tentang perkiraan ini',
    estimateHint:
      'Perkiraan dari jumlah dasar — isi jumlah sebenarnya untuk bulan ini.',
  },

  forms: {
    name: 'Nama',
    recurringNamePlaceholder: 'Netflix, listrik…',
    oneOffNamePlaceholder: 'Kado ulang tahun, tiket kereta…',
    amount: 'Jumlah',
    baselineEstimate: 'Perkiraan dasar',
    category: 'Kategori',
    repeatsEvery: 'Berulang setiap',
    period: 'Periode',
    unit: 'Satuan',
    weeks: 'Minggu',
    months: 'Bulan',
    startDate: 'Tanggal mulai',
    endDate: 'Tanggal selesai (opsional)',
    noEnd: 'Tanpa akhir',
    variable: 'Jumlah tidak tetap (isi per bulan)',
    currencyLocked:
      'Untuk mengganti mata uang, isi tanggal selesai lalu tambahkan yang baru.',
    date: 'Tanggal',
  },

  datePicker: {
    placeholder: 'Pilih tanggal',
    clear: 'Hapus tanggal',
  },

  monthPicker: {
    previousYear: 'Tahun sebelumnya',
    nextYear: 'Tahun berikutnya',
  },

  chart: {
    empty: 'Belum ada yang bisa ditampilkan di grafik.',
    total: 'Total',
  },

  quickAdd: {
    title: 'Tambah cepat',
    heading: {
      out: 'Tambah pengeluaran',
      in: 'Tambah pemasukan',
    },
    direction: {
      out: 'Pengeluaran',
      in: 'Pemasukan',
    },
    kind: {
      'one-off': 'Satu kali',
      recurring: 'Rutin',
    },
    saved: 'Tersimpan',
    savedKind: {
      'one-off': { in: 'Pemasukan satu kali', out: 'Pengeluaran satu kali' },
      recurring: { in: 'Pemasukan rutin', out: 'Pengeluaran rutin' },
    },
    addAnother: 'Tambah lagi',
  },

  taxCalc: {
    title: 'Kalkulator gaji',
    taxYear: (year) =>
      `Tahun pajak UK ${year} · Inggris, Wales & Irlandia Utara`,
    intro:
      'Masukkan gaji kotor dan potongan sebelum pajak. Kami akan menghitung pajak, NI, dan gaji bersih bulanan Anda — lalu Anda bisa langsung menyimpannya ke pemasukan.',
    emptyState: 'Masukkan gaji kotor Anda untuk melihat rinciannya.',
    lockedError: 'Terkunci — buka kunci dulu',
    notPositiveError: 'Gaji bersih harus lebih dari nol',
    saved: 'Tersimpan sebagai pemasukan rutin',
    saveFailed: 'Gagal menyimpan pemasukan',
    saveTitle: 'Simpan sebagai pemasukan rutin',
    saveHint: {
      before: 'Menambahkan gaji bersih bulanan Anda sebesar',
      after:
        '— jumlah yang benar-benar masuk ke rekening Anda setelah pajak, NI, dan potongan — mulai hari ini.',
    },
    defaultName: 'Gaji',
    saveButton: 'Simpan sebagai pemasukan',

    annualGross: 'Gaji kotor tahunan',
    perMonthBeforeDeductions: (amount) =>
      `${amount}/bulan sebelum potongan apa pun`,
    pensionSacrifice: 'Iuran pensiun (salary sacrifice)',
    perMonthFromGross: (amount) =>
      `${amount}/bulan dari gaji kotor sebelum pajak + NI`,
    otherDeductions: 'Potongan lain',
    otherDeductionsHint:
      'Opsional — misalnya cycle-to-work, skema saham, asuransi kesehatan swasta, gym…',
    deductionNamePlaceholder: 'Asuransi',
    monthlyAmount: 'Jumlah bulanan',
    removeDeduction: 'Hapus potongan',
    preTax: 'Sebelum pajak (salary sacrifice)',
    postTax: 'Setelah pajak',

    monthlyTakeHome: 'Gaji bersih bulanan',
    perYear: (amount) => `${amount} per tahun`,
    perYearShort: (amount) => `${amount}/thn`,
    effectiveRate: 'Pajak + NI efektif',
    ofGross: 'dari gaji kotor',
    grossSalary: 'Gaji kotor',
    beforeDeductions: 'Sebelum potongan apa pun',
    pension: 'Pensiun',
    pensionPercent: (percent) => `Salary sacrifice ${percent}%`,
    preTaxDeduction: 'Potongan sebelum pajak',
    salarySacrifice: 'Salary sacrifice',
    taxablePay: 'Penghasilan kena pajak',
    incomeTax: 'Pajak penghasilan',
    ukTaxYear: (year) => `UK ${year}`,
    nationalInsurance: 'National Insurance',
    niClass: 'Class 1 karyawan',
    postTaxDeduction: 'Potongan setelah pajak',
    fromTakeHome: 'Dari gaji bersih',
    takeHomePay: 'Gaji bersih',
    whereEachPoundGoes: 'Ke mana setiap £1 pergi',
    barOtherPreTax: 'Lainnya sebelum pajak',
    barNi: 'NI',
    barOtherPostTax: 'Lainnya setelah pajak',
    barTakeHome: 'Gaji bersih',
  },
}
