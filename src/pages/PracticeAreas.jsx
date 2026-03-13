import React from 'react'
import '../styles/PracticeAreas.css'

function PracticeAreas() {
  return (
    <div className='practice-container'>
        <div className='practice-card'>
            <h2>Business Law</h2>
            <p>Contracts, negotiations, and legal guidance for businesses of all sizes.</p>
        </div>
        <div className="practice-card">
            <h2>Family Law</h2>
            <p>Divorce, custody, and family-related legal matters handled professionally.</p>
        </div>
        <div className="practice-card">
            <h2>Criminal Defense</h2>
            <p>Expert defense services with a focus on protecting your rights.</p>
        </div>
        <div className="practice-card">
            <h2>Real Estate Law</h2>
            <p>Property transactions, leases, and dispute resolution.</p>
        </div>
    </div>
  )
}

export default PracticeAreas