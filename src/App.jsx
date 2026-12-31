
import { useState } from 'react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('Home')

  const posts = [
    { id: 1, title: 'Blog Post 1', author: 'Author Name', date: '12 Dec 2026' },
    { id: 2, title: 'Blog Post 2', author: 'Author Name', date: '12 Dec 2026' },
    { id: 3, title: 'Blog Post 3', author: 'Author Name', date: '12 Dec 2026' }
  ]

  return (
    <div className="app-container">

      <header className="header">
        <h2>Blog Editor</h2>
        <span className="notification">♟</span>
      </header>

      <main>
        <section className="hero-section">
          <h1>Write · Share · Inspire</h1>
          <p>Share your thoughts with the world.</p>

          <button className="create-btn">
            + Create New Blog
          </button>

          <div className="hero-image">
            <span>▧</span>
          </div>
        </section>

        <section className="latest-section">
          <div className="section-heading">
            <h2>Latest Posts</h2>
            <button onClick={() => setActiveTab('Posts')}>
              See All →
            </button>
          </div>

          <div className="posts-list">
            {posts.map((post) => (
              <article className="post-card" key={post.id}>
                <div className="post-image">▧</div>

                <div className="post-info">
                  <h3>{post.title}</h3>
                  <div className="post-lines">
                    <span></span>
                    <span></span>
                  </div>
                  <p>{post.author} · {post.date}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <nav className="bottom-nav">
        <button onClick={() => setActiveTab('Home')}>
          <span>⌂</span>
          Home
        </button>

        <button onClick={() => setActiveTab('Posts')}>
          <span>▤</span>
          Posts
        </button>

        <button onClick={() => setActiveTab('Create')}>
          <span>⊕</span>
          Create
        </button>

        <button onClick={() => setActiveTab('Profile')}>
          <span>◎</span>
          Profile
        </button>
      </nav>

    </div>
  )
}

export default App

  
   

