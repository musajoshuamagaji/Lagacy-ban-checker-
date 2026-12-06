Deploy on Vercel
1. Upload this folder to GitHub (or run `vercel` from it).
2. In Vercel > Project > Settings > Environment Variables add:
   BARON_API_URL = https://baron0.com/api/v2/check
   BARON_API_KEY = your live key
3. Deploy. Your site and API are at https://YOUR-PROJECT.vercel.app
4. Put that URL in legacy-apk-web.zip > app.js as API_BASE, then convert to APK.
