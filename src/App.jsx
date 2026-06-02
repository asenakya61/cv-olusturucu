import { useMemo, useRef, useState } from 'react'
import html2canvas from 'html2canvas'
import { jsPDF } from 'jspdf'
import './App.css'

function App() {
  const previewRef = useRef(null)
  const [template, setTemplate] = useState('modern')
  const [formData, setFormData] = useState({
    fullName: 'Alex Morgan',
    phone: '+1 (555) 234-7890',
    email: 'alex.morgan@email.com',
    education:
      'B.Sc. in Computer Science - Stanford University (2018 - 2022)\nRelevant Coursework: Data Structures, UX Design, Web Engineering',
    workExperience:
      'Frontend Developer - NovaTech Solutions (2022 - Present)\n- Built reusable React components used across 4 products\n- Improved dashboard performance by 35% through code splitting\n- Collaborated with design and backend teams for feature delivery',
    skills: 'React, JavaScript, TypeScript, HTML, CSS, Git, REST APIs, Figma',
  })

  const handleInputChange = (event) => {
    const { name, value } = event.target
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const skillsList = useMemo(() => {
    return formData.skills
      .split(',')
      .map((skill) => skill.trim())
      .filter(Boolean)
  }, [formData.skills])

  const handleDownloadPDF = async () => {
    if (!previewRef.current) {
      return
    }

    const canvas = await html2canvas(previewRef.current, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff',
      windowWidth: previewRef.current.scrollWidth,
    })

    const imageData = canvas.toDataURL('image/png')
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    })

    const pageWidth = pdf.internal.pageSize.getWidth()
    const pageHeight = pdf.internal.pageSize.getHeight()
    const margin = 10
    const usableWidth = pageWidth - margin * 2
    const usableHeight = pageHeight - margin * 2

    const imageWidth = canvas.width
    const imageHeight = canvas.height
    const ratio = Math.min(usableWidth / imageWidth, usableHeight / imageHeight)
    const renderWidth = imageWidth * ratio
    const renderHeight = imageHeight * ratio

    const xOffset = (pageWidth - renderWidth) / 2
    const yOffset = margin

    pdf.setFillColor(255, 255, 255)
    pdf.rect(0, 0, pageWidth, pageHeight, 'F')
    pdf.addImage(imageData, 'PNG', xOffset, yOffset, renderWidth, renderHeight)
    pdf.save(`${(formData.fullName || 'cv').replace(/\s+/g, '-').toLowerCase()}-cv.pdf`)
  }

  return (
    <main className="cv-builder">
      <section className="form-panel">
        <div className="panel-header">
          <p className="eyebrow">CV Builder</p>
          <h1>Create Your Professional CV</h1>
          <p>
            Fill in your information to instantly generate a clean and modern CV
            preview.
          </p>
        </div>

        <form className="cv-form" onSubmit={(event) => event.preventDefault()}>
          <label>
            CV Template
            <select
              name="template"
              value={template}
              onChange={(event) => setTemplate(event.target.value)}
            >
              <option value="modern">Modern</option>
              <option value="classic">Classic</option>
              <option value="minimal">Minimal</option>
            </select>
          </label>

          <label>
            Full Name
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              placeholder="Enter your full name"
            />
          </label>

          <label>
            Phone Number
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="Enter your phone number"
            />
          </label>

          <label>
            Email
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Enter your email"
            />
          </label>

          <label>
            Education
            <textarea
              name="education"
              value={formData.education}
              onChange={handleInputChange}
              placeholder="List your education details"
              rows={4}
            />
          </label>

          <label>
            Work Experience
            <textarea
              name="workExperience"
              value={formData.workExperience}
              onChange={handleInputChange}
              placeholder="Describe your work experience"
              rows={6}
            />
          </label>

          <label>
            Skills
            <textarea
              name="skills"
              value={formData.skills}
              onChange={handleInputChange}
              placeholder="Add your skills (comma separated)"
              rows={3}
            />
          </label>

          <button type="button" className="download-btn" onClick={handleDownloadPDF}>
            Download PDF
          </button>
        </form>
      </section>

      <section className="preview-panel">
        <article className={`cv-preview template-${template}`} ref={previewRef}>
          <header className="cv-header">
            <h2>{formData.fullName || 'Your Name'}</h2>
            <div className="contact">
              <span>{formData.phone || 'Phone Number'}</span>
              <span>{formData.email || 'Email Address'}</span>
            </div>
          </header>

          <section className="cv-section">
            <h3>Education</h3>
            <p className="multiline">{formData.education || 'Your education details.'}</p>
          </section>

          <section className="cv-section">
            <h3>Work Experience</h3>
            <p className="multiline">
              {formData.workExperience || 'Your work experience details.'}
            </p>
          </section>

          <section className="cv-section">
            <h3>Skills</h3>
            <ul className="skills-list">
              {skillsList.length > 0 ? (
                skillsList.map((skill) => <li key={skill}>{skill}</li>)
              ) : (
                <li>Add your skills to display them here.</li>
              )}
            </ul>
          </section>
        </article>
      </section>
    </main>
  )
}

export default App
