Data Visualization Dashboard
 Project Overview
-------------------------------------------------------------------------
This project is a Data Visualization Dashboard built using React.js and Recharts.
It allows users to visualize and analyze data through interactive charts and filters.

The dashboard displays data using Line Charts, Bar Charts, and Pie Charts and enables users to filter information based on categories.
-------------------------------------------------------------------------
 Features

📈 Interactive Line Chart

📊 Bar Chart for data comparison

🥧 Pie Chart for category distribution

🔍 Category-based filtering (Electronics, Books, Clothing)

⏳ Loading indicator while data is fetched

📱 Responsive design for mobile, tablet, and desktop

♿ Basic accessibility support

⚠️ Error handling for empty datasets

🧩 Modular and reusable components
-------------------------------------------------------------------------
Technologies Used

React.js (Vite)

Recharts

JavaScript (ES6+)

HTML5

CSS3

Node.js & npm

📂 Project Structure
my-dashboard/
├── public/
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx
│   │   ├── charts/
│   │   │   ├── LineChart.jsx
│   │   │   ├── BarChart.jsx
│   │   │   ├── PieChart.jsx
│   │   ├── filters/
│   │   │   └── CategoryFilter.jsx
│   │   ├── common/
│   │   │   └── LoadingSpinner.jsx
│   ├── data/
│   │   └── mockData.json
│   ├── utils/
│   │   └── dataTransformers.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
└── README.md

⚙️ Installation and Setup
Prerequisites

Make sure you have:

Node.js (v16 or above)

npm (Node Package Manager)

Steps to Run the Project

1️⃣ Clone or Download the Project

git clone https://github.com/guravani-prasanna/DV-Dashboard


Or download the ZIP file and extract it.

2️⃣ Navigate to Project Folder

cd my-dashboard


3️⃣ Install Dependencies

npm install


4️⃣ Start Development Server

npm run dev


5️⃣ Open in Browser

http://localhost:5173

📊 Usage

Select a category from the dropdown filter.

The charts will automatically update.

View data trends in Line, Bar, and Pie charts.

If no data is available, an error message is displayed.

🧪 Testing

Basic testing is performed on utility functions such as data filtering.

Example:

filterData(data, { category: "Electronics" });


This ensures correct data is returned.

♿ Accessibility

All input fields have labels.

Charts support keyboard navigation.

ARIA attributes are used where necessary.

📱 Responsive Design

The dashboard layout adapts to:

Mobile devices

Tablets

Desktop screens

This is achieved using responsive containers and CSS media queries.

⚠️ Error Handling

Displays loading spinner while fetching data.

Shows “No Data Found” message if filters return empty results.

Prevents application crashes.

🔮 Future Enhancements

Add date range filter

Add region-based filtering

Export charts as images

Connect to real API

Advanced analytics features

👨‍💻 Author

Name: Guravani Prasanna
Project: Data Visualization Dashboard
Technology: React + Recharts

📄 License

This project is for educational purposes only.