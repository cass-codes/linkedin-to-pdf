import LinkedInForm from '@/components/linkedInForm'

import styles from './index.module.css'

export default function Page() {
  return <div className={styles.app_container}>
    <h1 className={styles.header}>From LinkedIn URL to Resume</h1>
    <p>Do you find yourself growing tired of scrolling past LinkedIn activity notifications just to find out where someone went to college? Are you tired of spending countless hours on your LinkedIn profile just for someone to ask for your resume?</p>
    <p>Well you&apos;re in luck!</p>
    <p>This handy tool will let you paste in a URL to a LinkedIn profile, push a button, and BAM!! PDF Resume just for you!</p> 
    <h2>Try is here:</h2>
    <LinkedInForm />
  </div>
}