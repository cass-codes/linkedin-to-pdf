
import { useState } from "react"

import styles from './linkedInForm.module.css'

export default function LinkedInForm() {
  const [linkedInUrl, setLinkedUrl] = useState('')

  function handleUrlChange(event) {
    setLinkedUrl(event.target.value)
  }

  function handleOnSubmit(event) {
    event.preventDefault();
    // TODO: Add validation that the url is formatted correctly
    fetch(`http://localhost:4000/api/linkedIn?url=${linkedInUrl}`, {
      headers: {
        "Access-Control-Allow-Origin": "true"
      }
    }).then((res) => {
      console.log('got it!', res.json())
    }).catch(() => console.error('error fetching linkediN url'))
  }
  
  return <div className={styles.linked_in_form_container}>
    <form onSubmit={handleOnSubmit} >
      <input type="text" onChange={handleUrlChange} className={styles.url_input}></input>
      <input type="submit" value="Generate PDF Resume" className={styles.generate_button} />
    </form>
  </div>
}