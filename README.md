# Electric Vehicle Population Analytics Dashboard

A React.js dashboard that visualizes key insights from Electric Vehicle (EV) population data.

## Features

- **Interactive Dashboard**: Clean, modern interface with key metrics and visualizations
- **Data Visualization**: Bar charts and pie charts showing vehicle distribution by make, year, and county
- **Statistics Overview**: Key metrics including total vehicles, makes, models, and average values
- **Responsive Design**: Works on desktop and mobile devices
- **Real Data**: Sample dataset representing typical EV population characteristics

## Technologies Used

- React.js 18
- Vite (Build tool)
- Recharts (Data visualization)
- CSS3 (Styling)

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ev-analytics-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Deployment

### Option 1: Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

### Option 2: Netlify

1. Build the project:
```bash
npm run build
```

2. Drag and drop the `dist` folder to [Netlify Drop](https://app.netlify.com/drop)

### Option 3: GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to package.json scripts:
```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```

3. Deploy:
```bash
npm run deploy
```

## Data Source

The dashboard uses a sample dataset representing Electric Vehicle population data. The dataset includes information about:
- Vehicle identification (VIN, Make, Model)
- Location data (County, City, State)
- Technical specifications (Electric Range, Base MSRP)
- Registration details

## Project Structure

```
src/
├── components/
│   └── Dashboard.jsx    # Main dashboard component
├── data/
│   └── evData.js       # Sample EV dataset
├── App.jsx             # Main app component
├── App.css             # Global styles
└── main.jsx            # React entry point
```

## Customization

To use your own dataset:
1. Replace the data in `src/data/evData.js`
2. Update the data processing functions as needed
3. Modify the chart configurations in `src/components/Dashboard.jsx`

## License

This project is created for assessment purposes.
