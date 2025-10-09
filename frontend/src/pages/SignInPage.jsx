import { SignIn } from '@clerk/clerk-react'

const SignInPage = () => {
  return (
    <div className="auth-page">
      <SignIn 
        path="/sign-in" 
        routing="path" 
        signUpUrl="/sign-up"
        redirectUrl="/"
      />
    </div>
  )
}

export default SignInPage