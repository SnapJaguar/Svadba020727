# Инструкция по публикации сайта (доступно в РФ бесплатно)

Вы можете опубликовать сайт на **GitHub Pages** или **Vercel** за пару минут. Оба сервиса полностью бесплатны и доступны из России без VPN.

---

### Вариант 1: GitHub Pages (Самый простой и популярный)

1. Установите [Git](https://git-scm.com/), если еще не установлен.
2. Откройте терминал в папке проекта (`C:\Projects\my-app`) и выполните команды:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```
3. Создайте новый публичный репозиторий на [GitHub](https://github.com/new) (например, `wedding`).
4. Свяжите проект с репозиторием и отправьте код (замените `YOUR_USERNAME` и `wedding` на свои данные):
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/wedding.git
   git branch -M main
   git push -u origin main
   ```
5. Перейдите на GitHub в настройки репозитория: **Settings** -> **Pages**.
6. В разделе **Build and deployment** в поле **Source** выберите **Deploy from a branch**, а ветку укажите `main` / `/(root)` и нажмите **Save**.
7. Через минуту GitHub выдаст вам постоянную ссылку на сайт (например: `https://your_username.github.io/wedding/`), которая будет работать у всех в России 24/7!

---

### Вариант 2: Vercel (Через сайт без консоли)

1. Зарегистрируйтесь на [Vercel.com](https://vercel.com/) (можно войти через GitHub).
2. Нажмите **Add New...** -> **Project**.
3. Импортируйте ваш GitHub-репозиторий с сайтом.
4. Нажмите **Deploy**. Vercel выдаст красивую ссылку вроде `https://wedding.vercel.app`, которая также работает в России без VPN.
