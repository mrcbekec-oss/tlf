document.addEventListener('DOMContentLoaded', () => {
    // Saat ve Tarih Güncelleme
    const statusTime = document.getElementById('status-time');
    const lockTime = document.getElementById('lock-time');
    const lockDate = document.getElementById('lock-date');

    function updateTime() {
        const now = new Date();
        let hours = now.getHours().toString().padStart(2, '0');
        let minutes = now.getMinutes().toString().padStart(2, '0');
        
        statusTime.textContent = `${hours}:${minutes}`;
        lockTime.textContent = `${hours}:${minutes}`;

        const options = { weekday: 'long', month: 'long', day: 'numeric' };
        // Türkçe tarih formatı
        lockDate.textContent = now.toLocaleDateString('tr-TR', options);
    }
    
    // İlk çalıştırma ve interval ayarı
    updateTime();
    setInterval(updateTime, 1000);

    // Kilit Ekranı -> Ana Ekran Geçişi
    const lockScreen = document.getElementById('lock-screen');
    const homeScreen = document.getElementById('home-screen');
    
    // Kilit ekranına tıklayınca veya "yukarı kaydırınca" açılsın
    lockScreen.addEventListener('click', () => {
        lockScreen.classList.remove('active');
        homeScreen.classList.add('active');
    });

    // Uygulamaları Açma
    const appIcons = document.querySelectorAll('.app-icon-wrapper');
    const appWindows = document.querySelectorAll('.app-window');

    appIcons.forEach(icon => {
        icon.addEventListener('click', () => {
            const appName = icon.getAttribute('data-app');
            if (appName) {
                const targetApp = document.getElementById(`app-${appName}`);
                if (targetApp) {
                    // Ana ekranı biraz küçült/gizle (iOS efekti için)
                    homeScreen.style.transform = 'scale(0.95)';
                    homeScreen.style.opacity = '0.5';
                    
                    // Uygulamayı aç
                    targetApp.classList.add('open');
                }
            }
        });
    });

    // Uygulamaları Kapatma (Home Bar)
    const homeBarContainer = document.getElementById('home-bar');
    
    homeBarContainer.addEventListener('click', () => {
        // Tüm açık uygulamaları kapat
        let isAppOpen = false;
        appWindows.forEach(app => {
            if (app.classList.contains('open')) {
                app.classList.remove('open');
                isAppOpen = true;
            }
        });

        if (isAppOpen) {
            // Ana ekranı normale döndür
            homeScreen.style.transform = 'scale(1)';
            homeScreen.style.opacity = '1';
        } else {
            // Eğer ana ekrandayken basılırsa kilit ekranına dön (İsteğe bağlı)
            homeScreen.classList.remove('active');
            lockScreen.classList.add('active');
        }
    });

    // Dokunmatik Kapatma (Swipe kaydırma - basit mantık)
    let touchStartY = 0;
    
    homeBarContainer.addEventListener('touchstart', (e) => {
        touchStartY = e.touches[0].clientY;
    });

    homeBarContainer.addEventListener('touchend', (e) => {
        let touchEndY = e.changedTouches[0].clientY;
        if (touchStartY - touchEndY > 30) { // Yukarı doğru 30px kaydırma
            homeBarContainer.click(); // Tıklama işlevini çağır
        }
    });

});
