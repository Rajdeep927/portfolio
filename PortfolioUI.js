
import React from 'react';

export default function Portfolio(){
  const photo='/photo.jpg';
  const resume='/resume.pdf';

  return (
    <div className='min-h-screen bg-gray-50 text-gray-900'>
      <header className='bg-white shadow'>
        <div className='max-w-5xl mx-auto px-6 py-6 flex justify-between items-center'>
          <div className='flex gap-4 items-center'>
            <img src={photo} className='w-16 h-16 rounded-full object-cover border shadow'/>
            <div>
              <h1 className='text-2xl font-semibold'>Rajdeep Mitra</h1>
              <p className='text-sm text-gray-500'>Aspiring SDE | ML Enthusiast</p>
            </div>
          </div>
          <nav className='flex gap-4 text-sm'>
            <a href='#projects' className='hover:underline'>Projects</a>
            <a href='#skills' className='hover:underline'>Skills</a>
            <a href='#contact' className='hover:underline'>Contact</a>
            <a href={resume} download className='px-4 py-2 bg-indigo-600 text-white rounded-lg shadow'>
              Download CV
            </a>
          </nav>
        </div>
      </header>

      <main className='max-w-5xl mx-auto px-6 py-12'>
        <section className='grid md:grid-cols-3 gap-8'>
          <div className='md:col-span-2'>
            <h2 className='text-3xl font-bold mb-4'>About Me</h2>
            <p className='text-gray-700 leading-relaxed'>
              B.Tech CSE student experienced in ML, full‑stack development (React, Node),
              Python, MySQL, MongoDB & TensorFlow. Passionate about AI and development.
            </p>

            <h3 className='text-2xl font-semibold mt-10'>Projects</h3>
            <ul className='space-y-4 mt-4' id='projects'>
              <li className='bg-white p-4 rounded shadow'>
                <h4 className='font-semibold'>Crop Recommendation</h4>
                <p className='text-sm text-gray-600'>95.7% accuracy | Random Forest, KNN.</p>
              </li>
              <li className='bg-white p-4 rounded shadow'>
                <h4 className='font-semibold'>Brain Tumor Detection</h4>
                <p className='text-sm text-gray-600'>CNN model | TensorFlow & OpenCV.</p>
              </li>
              <li className='bg-white p-4 rounded shadow'>
                <h4 className='font-semibold'>Library Management System</h4>
                <p className='text-sm text-gray-600'>React + Node + MongoDB.</p>
              </li>
              <li className='bg-white p-4 rounded shadow'>
                <h4 className='font-semibold'>Mental Health Prediction</h4>
                <p className='text-sm text-gray-600'>Random Forest | 89% accuracy.</p>
              </li>
            </ul>
          </div>

          <aside className='bg-white p-6 rounded shadow text-center'>
            <img src={photo} className='w-36 h-36 rounded-full object-cover mx-auto'/>
            <h3 className='text-xl font-semibold mt-4'>Rajdeep Mitra</h3>
            <p className='text-sm text-gray-500'>B.Tech | Techno Main Salt Lake</p>

            <div className='mt-4 text-left text-sm text-gray-600'>
              <p>Email: rajdeep2kbtech@gmail.com</p>
              <p>Phone: +91 98753 07416</p>
              <p>GitHub: github.com/Rajdeep927</p>
              <p>LinkedIn: linkedin.com/in/rajdeep-mitra-b1b7b5332</p>
            </div>
          </aside>
        </section>

        <section id='skills' className='mt-12'>
          <h2 className='text-2xl font-bold mb-4'>Skills</h2>
          <div className='flex flex-wrap gap-2'>
            {['HTML','CSS','Java','Python','React','Node.js','MongoDB','MySQL','TensorFlow','scikit-learn']
              .map(s=> <span key={s} className='px-3 py-1 bg-white rounded-full shadow text-sm'>{s}</span>)}
          </div>
        </section>

        <section id='contact' className='mt-12'>
          <h2 className='text-2xl font-bold mb-4'>Contact</h2>
          <p className='text-gray-700'>Open for internships, collaborations & projects.</p>
        </section>
      </main>

      <footer className='text-center py-6 text-sm text-gray-500 bg-white border-t'>
        © {new Date().getFullYear()} Rajdeep Mitra
      </footer>
    </div>
  );
}
