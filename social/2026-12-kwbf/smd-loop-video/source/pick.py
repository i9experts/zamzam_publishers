import sys, json, os, subprocess
tree = sys.argv[1]; out = sys.argv[2]
rows = {}
for line in open(tree, encoding='utf-8'):
    p = [x.strip() for x in line.split(' | ')]
    if len(p) == 3 and not p[0].startswith('[D]'):
        rows[(p[2], p[0])] = p[1]
C, E, Q, U = '/CHILDREN BOOKS', '/ENGLISH BOOKS', '/Quraan Panj Pare Juz Amma', '/URDU BOOKS'
P = [
 ('quran', 'The Holy Quran (13 Lines)', Q+'/13 Line Quraan 20x30 8', 'Output 4 Color The Holy Quran F.jpg'),
 ('quran', '13 Line Quran Tajweed Colour Coded', Q+'/13 Line Quraan Tajwidi Color Coded', '13-Line-Tajweed 1ups image.jpg'),
 ('quran', '13 Line Bayazi Quran', Q+'/Bayazi Quraan 13 line', '13 LINE BAYAZI QURAAN TITLE OCT 2025-F.jpg'),
 ('quran', 'Noorani Qaida Tajweedi', Q+'/Noorani Qaidah Tajwidi', 'Title Final-F.jpg'),
 ('quran', '13 Line Quran (Green)', Q, '13 line New QURAAN 20x30 16 TITLE NEW TITLE green-01.jpg'),
 ('quran', 'Amma Para 501', Q, 'Ammapara 501 adv 1-01.jpg'),
 ('quran', 'Bayaz Wala Quran', Q, 'Bayaz wala Quraan.jpg'),
 ('quran', 'Amma Para', Q, 'New Amma Para Title Cover Output-01.jpg'),
 ('quran', 'Panj Surah', Q, 'PANJ SURAH TITLE-02.jpg'),
 ('urdu', 'Asaan Tafseer Quran Majeed', U+'/Asaan Tafsir', 'Asaan Tafseer Quran Majeed Title Output-01.jpg'),
 ('urdu', 'Hidaya al-Durari', U+'/Hidaya Durari', 'Hidaya Al Durari TITLE   VOL  2 F.jpg'),
 ('urdu', 'Hidayat-us-Saari', U+'/Hidayatus Sari', 'Output-4-Color-Hidayar-ul-Saari-Title F.jpg'),
 ('urdu', 'Jadid Fiqhi Masail', U+'/Jadid Fiqhi Masail', 'Jadid fiqhi Masail NEW TITLE LAHORE-01.jpg'),
 ('urdu', "Jami' al-Siyar", U+'/Jami ul Siyaar', 'Output 4 Color Jāmiʿ al-Siyar Urdu Book Cover-F.jpg'),
 ('urdu', 'Khulasa Usool ash-Shashi', U+'/KHULASA USOOL SHASHI', 'KHULASA USOOL SHASHI F.jpg'),
 ('urdu', 'Kitab-e-Namaz', U+'/Kitaab Namaz', 'KITABE NAMAZ NEW TITLE F.jpg'),
 ('urdu', 'Namaz-e-Hanafi', U+'/Namaz e hanfi Final-01 FRONT', 'Namaz e hanfi Final-01 FRONT.jpg'),
 ('urdu', 'Qabil-e-Iqtida Hastiyan', U+'/Qabil Iqtida Hastiyan', 'Output 4 Color Qabil-e-Iktedar Title- F.jpg'),
 ('urdu', 'Rakht-e-Safar', U+'/Rakht e Safar Output', 'Title Rakht e Safar F-01.jpg'),
 ('urdu', 'Shohar Ke Roop Mein', U+'/Shohar Ke roop me', 'Shohar ke roop me TITLE-01.jpg'),
 ('urdu', 'Taiseer-ul-Mantiq', U+'/Taiseer ul Mantiq', 'Taseer-ul-Mantiq F.jpg'),
 ('urdu', 'Tajweed Baraye Mubtadeen', U+'/Tajweed-Barae-Mubtadeen', 'Tajweed-Barae-Mubtadeen F.jpg'),
 ('urdu', 'Tohfat-ul-Qari', U+'/Tohfatul Qari', 'Tohfa tul Qari Vol 01 Final F.jpg'),
 ('urdu', 'Ummahat-ul-Momineen', U+'/Ummahatul Mominin', 'Ummahatul Momineen F.jpg'),
 ('urdu', 'Ad-Dua al-Masnoon', U, 'Ad Dua Al Masnoon Title OUTPUT 2ups f-01.jpg'),
 ('urdu', 'Aqaid-e-Islam', U, 'Aqaid islam cover 1-01.jpg'),
 ('urdu', 'Asaan Namaz', U, 'Asaan Namaz Artwork-01 F.jpg'),
 ('urdu', 'Fatawa Darul Uloom Zakariya', U, 'Fatawa DUZ VOL-2 OUTPUT.jpg'),
 ('urdu', 'Hayat-us-Sahaba', U, 'Hayat-us-Sahaba Titles-01.jpg'),
 ('urdu', 'Hijaz Ke Heere', U, 'Hijaz Kay Hery Final.jpg'),
 ('urdu', 'Hijaz Ki Kaliyan', U, 'Hijaz ki Kalyan title cover-01.jpg'),
 ('urdu', 'Ilm-ul-Kalam', U, 'Ilm ul Kalam Title OUTPUT-01.jpg'),
 ('urdu', 'Islam Aur Daur-e-Hazir', U, 'Islam aur dore hazir Title Output-01.jpg'),
 ('urdu', 'Jadid Fiqhi Masail (Vols.)', U, 'Jadid fiqhi Masail Jild 2-4-5-01.jpg'),
 ('urdu', 'Khulasa Noor-ul-Yaqeen', U, 'Khulasa Noor ul Yaqeen Jild 1 -f OUTPUT-f-01.jpg'),
 ('urdu', 'Kitab-ul-Fatawa', U, 'Kitab Fatawa Title Final Output NEW.jpg'),
 ('urdu', 'Marghoob-ul-Adillah', U, 'Marghob ul Adillah.jpeg'),
 ('urdu', 'Marghoob-ul-Fiqh', U, 'Marghob ul Fiqh.jpeg'),
 ('urdu', 'Matn-ul-Aqeedah', U, 'Matanul Aqeeda FINAL outptu-01.jpg'),
 ('urdu', 'Moin-ul-Faraiz', U, 'MOIN UL FARAIZ-01.jpg'),
 ('urdu', 'Momin Ka Hathiyar', U, 'Momin ka hathyar  OUTPUT-01FRONT.jpg'),
 ('urdu', 'Qamoos al-Fiqh', U, 'Qamoos Al Fiqh-01.jpg'),
 ('urdu', 'Ramzan-ul-Mubarak Qeemti Banaiye', U, 'Ramzaan ul Mubarak Qeemti Banaye F.jpg'),
 ('urdu', 'Rahmatullahil Wasi\'ah', U, 'Rehmatullahi Wasiyah Jild 1-01.jpg'),
 ('urdu', 'Riyadh-us-Saliheen (Arabic)', U, 'Riaz us Saliheen (Arabic) Artwork Final-01.jpg'),
 ('urdu', 'Rauzat-us-Saliheen', U, 'Roza Tus Sualeheeen Title F.jpg'),
 ('english', 'Abridged Seeratul Mustafa', E+'/Abridge Seratul Mustafa ADV Pakistani', 'Abridged Seeratul Mustufa Title NEW  1-02.jpg'),
 ('english', 'Ahsan-ul-Qawaid', E+'/Ahsanul Qawaid', "Ahsan-Al-Qawa'id-01.jpg"),
 ('english', 'Al-Hizb-ul-Azam', E+'/Al Hizbul Azam', 'Hisb Ul Azam Pocketsize Zamzam F.jpg'),
 ('english', 'Al-Qiraat-ur-Rashida', E+'/Al Qiratur Rashida', 'Title Al Qiratur Rashida OUTPUT-F.jpg'),
 ('english', 'Dawat and Tabligh', E+'/Dawat and Tabligh', 'Dawat and Tabligh Artwork-01.jpg'),
 ('english', 'Munajat-e-Maqbool', E+'/Munajate Maqbool english color stirp', 'Title Munajate Maqbool OUTPUT-F.jpg'),
 ('english', 'Muntakhab Ahadith', E+'/Muntakhab Ahadith', 'Muntakhab Ahadith English F.jpg'),
 ('english', 'Quran Made Easy', E+'/Quraan made Easy NEW', 'QME F-01.jpg'),
 ('english', 'Stories of the Quran for Youth', E+'/Stories of the Quraan for youth', 'Stories of the Quraan for Youth TITLE-f-01.jpg'),
 ('english', 'Story of Surah Yusuf', E+'/Story of Surah Yousuf', 'Story of Surah Yousuf.jpg'),
 ('english', 'Taleem-ul-Haq', E+'/Taleem Ul Haq (ADV)', 'Taleem ul Haq NEW REVISED ZAMZAM OUTPUT 0.75-01.jpg'),
 ('english', 'Taleem-ul-Islam', E+'/Taleem ul Islaam NEW', 'TALEEM UL ISLAAM OUTPUT F.jpg'),
 ('english', 'Fatawa Darul Uloom Zakariyya', E, 'Fatawa Darul Uloom Zakariyah.jpg'),
 ('english', "Fazail-e-A'maal", E, 'Fazaail-e-Amaal 4 color books Title NEW output-01.jpg'),
 ('english', 'Fazail-e-Sadaqaat', E, 'Fazaail-e-Sadaqaat title 4 color OUTPUT-01.jpg'),
 ('children', '200 Reminders', C+'/200 Reminders', '200 Reminders-F.jpg'),
 ('children', '30 Days of Ramadan', C+'/30 Days Ali Baba ke liye', '30 Days of Ramadan MAK F-01.jpg'),
 ('children', 'A Family Day', C+'/A Family Days Spent', 'A Family Day TITLE OUTPUT-01.jpg'),
 ('children', 'Facing the Spear', C+'/FACING THE SPEAR ALI BABA', 'Facing the spear title f.jpg'),
 ('children', 'My First Book on Insects', C+'/My First book on insects', 'my first book on insects-f.jpg'),
 ('children', 'My First Book on Opposites', C+'/My First book on opposites', 'my first book on opposites-F.jpg'),
 ('children', 'Quran Journal of Asma-ul-Husna', C+'/my Journal of Asma ul Husna', 'Quran Journal of Asma-ul-Husna Artwork-F.jpg'),
 ('children', 'My Salah Journal', C+'/My Salah Journal', 'MY SALAH JOURNAL-01 F.jpg'),
 ('children', 'Quran Journal of Behaviours', C+'/Quraan Journal of Behaviors', 'Quran Journal of Behaviours F-01.jpg'),
 ('children', 'Quran Journal', C+'/quran journal some pages jpg', 'Title Quran Journal f-01.jpg'),
 ('children', 'Suddenly His Life Changed', C+'/Suddenly His Life Changed', 'title suddenly F.jpg'),
 ('children', 'The Blessing of a Disabled Child', C+'/The Blessing of a Disable Child', 'The Blessing of a Disabled Child f.jpg'),
 ('children', "The Horse's Bridle", C+'/The Horse Bridle', 'the horse title.jpg'),
 ('children', 'The Kind Man', C+'/The kind man', 'title kind man test.jpg'),
 ('children', 'What Is Inside the Wood?', C+'/WHAT IS INSIDE WOOD', 'Title What is Inside The Wood.jpg'),
]
os.makedirs(out, exist_ok=True)
man = []
for i, (cat, title, path, fn) in enumerate(P):
    fid = rows.get((path, fn))
    if not fid:
        print('MISSING', path, fn); continue
    dst = os.path.join(out, f'{i:02d}.img')
    if not os.path.exists(dst) or os.path.getsize(dst) < 1000:
        subprocess.run(['curl', '-sL', '-o', dst, f'https://drive.usercontent.google.com/download?id={fid}&export=download&confirm=t'])
    man.append(dict(i=i, cat=cat, title=title, file=dst, src=fn))
    print(i, os.path.getsize(dst), title)
json.dump(man, open(os.path.join(os.path.dirname(out), 'manifest.json'), 'w'), indent=1)
