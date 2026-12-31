function Teams() {
    const atlDivision = ["TOR", "BOS", "PHI", "NYK", "BKN"]
    const cenDivision = ["CLE", "MIL", "IND", "DET", "CHI"]
    const swDivision = ["ATL", "CHA", "MIA", "ORL", "WAS"]



    return (
        <>
        <ul>
            <li>{atlDivision[0]}</li>
            <li>{atlDivision[1]}</li>
            <li>{atlDivision[2]}</li>
            <li>{atlDivision[3]}</li>
            <li>{atlDivision[4]}</li>
            <li>{atlDivision[5]}</li>
        </ul>
        <ul>
            <li>{cenDivision[0]}</li>
            <li>{cenDivision[1]}</li>
            <li>{cenDivision[2]}</li>
            <li>{cenDivision[3]}</li>
            <li>{cenDivision[4]}</li>
            <li>{cenDivision[5]}</li>
        </ul>
        <ul>
            <li>{swDivision[0]}</li>
            <li>{swDivision[1]}</li>
            <li>{swDivision[2]}</li>
            <li>{swDivision[3]}</li>
            <li>{swDivision[4]}</li>
            <li>{swDivision[5]}</li>
        </ul>
        </>
    )
}

export default Teams