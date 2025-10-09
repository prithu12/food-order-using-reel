import { SignUp } from '@clerk/clerk-react'

const SignUpPage = () => {
  return (
    <div className="auth-page">
      <SignUp 
        path="/sign-up" 
        routing="path" 
        signInUrl="/sign-in"
        redirectUrl="/"
      />
    </div>
  )
}

export default SignUpPage