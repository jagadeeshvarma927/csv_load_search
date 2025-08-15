# CSV Loader & Fuzzy Search Web App

This project lets you upload and search a CSV file using fuzzy search, hosted on GitHub Pages.

## How to Host Your CSV App on GitHub Pages

1. **Fork or clone this repository**
   - Clone: `git clone https://github.com/jagadeeshvarma927/csv_load_search.git`
   - Or create your own repo and copy these files.

2. **Add your CSV file**
   - Replace `data.csv` in the root folder with your own CSV file.
   - Make sure the first row contains column headers.

3. **Push your changes to GitHub**
   ```sh
   git add .
   git commit -m "Add my CSV file"
   git push origin main
   ```

4. **Enable GitHub Pages**
   - Go to your repository on GitHub.
   - Click `Settings` > `Pages`.
   - Under `Source`, select the `main` branch and `/ (root)` folder.
   - Click `Save`.

5. **Access your hosted app**
   - After a few minutes, your app will be live at:
     `https://<your-username>.github.io/csv_load_search/`
   - Example: `https://jagadeeshvarma927.github.io/csv_load_search/`

## How It Works
- The app loads your CSV file and displays it in a searchable table.
- Fuzzy search is powered by [Fuse.js](https://fusejs.io/).
- CSV parsing is handled by [PapaParse](https://www.papaparse.com/).

## Customization
- Edit `data.csv` to change your data.
- Edit `index.html`, `style.css`, or `script.js` to customize the UI or search behavior.

## Demo
![Demo Screenshot](demo.png)

---

**Tip:** You can use this template for any CSV-based search app. Just update your CSV and push to GitHub!
