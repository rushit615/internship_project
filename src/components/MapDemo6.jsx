import React from 'react'

const MapDemo6 = () => {
 var directors = [
    { id: 1, name: "Jack Snyder",Country:"USA",  bestMovie:"Justice League"   },
    { id: 2, name: "Russo Brothers", Country:"USA",  bestMovie:"Avengers:Endgame"},
    { id: 3, name: "Nitesh Tiwari", Country:"India",  bestMovie:"Dangal"},
    { id: 4, name: "Yuichiro Hayashi", Country:"Japan",  bestMovie:"Attack On Titan"},
    { id: 5, name: "Vince Gilligan", Country:"USA",  bestMovie:"Breaking Bed"},
    { id: 6, name: "S.S. Rajamouli", Country:"India",  bestMovie:"RRR"},
  ];
  return (
    <div style={{ textAlign: "center" }}>
      <h1>MAP DEMO 4</h1>
      <table className="table table-dark">
        <thead>
            <tr>
                <th>ID</th>
                <th>NAME</th>
                <th>Country</th>
                <th>Best Work</th>
            </tr>
        </thead>
        <tbody>
            {
                directors.map((dir)=>{
                    return <tr>
                        <td>{dir.id}</td>
                        <td>{dir.name}</td>
                        <td>{dir.pop}</td>
                        <td>{dir.AQI}</td>
                    </tr>
                })
            }
        </tbody>
      </table>
    </div>
  );
}

export default MapDemo6