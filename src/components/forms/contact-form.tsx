import { useEffect, useRef, useState, type FormEvent } from "react"
import HCaptcha from "@hcaptcha/react-hcaptcha"
import { CircleAlert, CircleCheck, Send } from "lucide-react"
import { Button, Input, Label, Textarea } from "@/components/ui"
import { useTheme } from "@/components/use-theme"

type Status = "idle" | "sending" | "success" | "error"

const COOLDOWN_MS = 60_000
const COMPACT_CAPTCHA_QUERY = "(max-width: 395px)"

export function ContactForm() {
  const { theme } = useTheme()
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [honeypot, setHoneypot] = useState("")
  const [token, setToken] = useState("")
  const [compactCaptcha, setCompactCaptcha] = useState(
    () => window.matchMedia(COMPACT_CAPTCHA_QUERY).matches
  )
  const [status, setStatus] = useState<Status>("idle")
  const [error, setError] = useState("")
  const captchaRef = useRef<HCaptcha>(null)

  useEffect(() => {
    const query = window.matchMedia(COMPACT_CAPTCHA_QUERY)
    const handleChange = (event: MediaQueryListEvent) => {
      setCompactCaptcha(event.matches)
      setToken("")
    }

    query.addEventListener("change", handleChange)
    return () => query.removeEventListener("change", handleChange)
  }, [])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (honeypot) {
      setStatus("success")
      return
    }

    if (!token) {
      setStatus("error")
      setError("Please complete the captcha.")
      return
    }

    const lastSent = Number(localStorage.getItem("contact_last_sent") ?? 0)
    if (Date.now() - lastSent < COOLDOWN_MS) {
      setStatus("error")
      setError("Please wait a minute before sending another message.")
      return
    }

    setStatus("sending")
    setError("")

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY,
          subject: `Portfolio message from ${form.name}`,
          from_name: "Portfolio Contact Form",
          name: form.name,
          email: form.email,
          message: form.message,
          "h-captcha-response": token,
        }),
      })
      const data = await response.json()

      if (data.success) {
        localStorage.setItem("contact_last_sent", String(Date.now()))
        setStatus("success")
        setForm({ name: "", email: "", message: "" })
      } else {
        throw new Error(data.message || "Something went wrong.")
      }
    } catch (submitError) {
      setStatus("error")
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Something went wrong."
      )
    } finally {
      captchaRef.current?.resetCaptcha()
      setToken("")
    }
  }

  const captchaTheme = theme === "light" ? "light" : "dark"

  return (
    <form onSubmit={handleSubmit} className="contact-form">
      <input
        type="text"
        name="website"
        value={honeypot}
        onChange={(event) => setHoneypot(event.target.value)}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="contact-form-row">
        <div className="contact-form-field">
          <Label htmlFor="contact-name">Name</Label>
          <Input
            id="contact-name"
            name="name"
            required
            maxLength={100}
            autoComplete="name"
            value={form.name}
            onChange={(event) =>
              setForm({ ...form, name: event.target.value })
            }
            placeholder="Your name"
            className="h-10"
          />
        </div>

        <div className="contact-form-field">
          <Label htmlFor="contact-email">Email</Label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={150}
            autoComplete="email"
            value={form.email}
            onChange={(event) =>
              setForm({ ...form, email: event.target.value })
            }
            placeholder="you@example.com"
            className="h-10"
          />
        </div>
      </div>

      <div className="contact-form-field">
        <Label htmlFor="contact-message">Message</Label>
        <Textarea
          id="contact-message"
          name="message"
          required
          rows={6}
          minLength={10}
          maxLength={2000}
          value={form.message}
          onChange={(event) =>
            setForm({ ...form, message: event.target.value })
          }
          placeholder="Tell me about your project, timeline, and goals..."
          className="min-h-36 resize-y"
        />
      </div>

      <div className="contact-form-captcha">
        <HCaptcha
          ref={captchaRef}
          sitekey="50b2fe65-b00b-4b9e-ad62-3ba471098be2"
          reCaptchaCompat={false}
          theme={captchaTheme}
          size={compactCaptcha ? "compact" : "normal"}
          onVerify={setToken}
          onExpire={() => setToken("")}
        />
      </div>

      <Button
        type="submit"
        disabled={status === "sending" || !token}
        className="h-10 gap-2 px-5 sm:justify-self-start"
      >
        {status === "sending" ? "Sending..." : "Send message"}
        <Send className="size-4" />
      </Button>

      <div aria-live="polite">
        {status === "success" && (
          <p className="contact-form-status text-success">
            <CircleCheck className="mt-0.5 size-4 shrink-0" />
            Thanks! Your message was sent. I'll get back to you soon.
          </p>
        )}
        {status === "error" && (
          <p className="contact-form-status text-destructive">
            <CircleAlert className="mt-0.5 size-4 shrink-0" />
            {error}
          </p>
        )}
      </div>
    </form>
  )
}
