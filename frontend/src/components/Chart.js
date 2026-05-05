// import * as React from 'react';
// import { PieChart } from '@mui/x-charts/PieChart';

// export default function Chart() {
//   return (
//     <PieChart
//       series={[
//         {
//           data: [
//             { id: 0, value: 10, label: 'series A'},
//             { id: 1, value: 15, label: 'series B' },
//             { id: 2, value: 50, label: 'series C' },
//           ],
//         },
//       ]}
//       width={400}
//       height={200}
//     />
//   );
// }





import React, { useEffect, useState } from 'react';
import { PieChart } from '@mui/x-charts/PieChart';
import axios from 'axios';

export default function Chart() {
    const [subcityData, setSubcityData] = useState([]);

    useEffect(() => {
        fetchSubcityCounts();
    }, []);

    const fetchSubcityCounts = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/customers/subcity-counts');
            setSubcityData(response.data);
        } catch (error) {
            console.error('Error fetching subcity counts:', error);
        }
    };

    return (
        <PieChart
            series={[
                {
                    data: subcityData,
                },
            ]}
            width={400}
            height={200}
        />
    );
}