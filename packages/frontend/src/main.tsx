import React from 'react'
import ReactDOM from 'react-dom/client'

const App = () => {
    return (
        <div style={{ fontFamily: 'system-ui, sans-serif', textAlign: 'center', marginTop: '50px' }}>
            <h1>Clawd School</h1>
            <p>Welcome to the Monorepo Frontend!</p>
        </div>
    )
}

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
)
