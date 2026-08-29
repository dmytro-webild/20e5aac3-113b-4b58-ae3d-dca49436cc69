import { useState, useEffect, FormEvent } from "react";
import { Star, Send, CheckCircle } from "lucide-react";
import TextAnimation from "@/components/ui/TextAnimation";
import ScrollReveal from "@/components/ui/ScrollReveal";

interface ReviewItem {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  date: string;
}

const initialReviews: ReviewItem[] = [
  {
    id: "1",
    name: "Mark van Dijk",
    role: "Ondernemer Eelde",
    rating: 5,
    text: "Fijne samenwerking gehad met Jetsse. Een hele strakke, snelle website opgeleverd die perfect aansluit bij mijn wensen. Duidelijke communicatie en eerlijke prijzen!",
    date: "12 mei 2024"
  },
  {
    id: "2",
    name: "Sanne Mulder",
    role: "Eigenaar Boetiek",
    rating: 5,
    text: "Super tevreden over het resultaat! Jetsse denkt echt met je mee en reageert ontzettend snel als je vragen hebt. Mijn klanten vinden de nieuwe site prachtig.",
    date: "3 april 2024"
  },
  {
    id: "3",
    name: "Peter de Vries",
    role: "Lokaal Bedrijf",
    rating: 5,
    text: "Eindelijk een webdesigner die duidelijke taal spreekt en afspraken nakomt. Geen onverwachte kosten achteraf en de site werkt uitstekend op mobiel.",
    date: "18 februari 2024"
  }
];

export default function TestimonialsSection() {
  const [reviews, setReviews] = useState<ReviewItem[]>(initialReviews);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [text, setText] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("visser_reviews");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setReviews(parsed);
          }
        } catch (e) {
          // ignore
        }
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("visser_reviews", JSON.stringify(reviews));
    }
  }, [reviews]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) {
      setError("Vul a.u.b. uw naam en een review in.");
      return;
    }
    setError("");

    const newReview: ReviewItem = {
      id: Date.now().toString(),
      name: name.trim(),
      role: role.trim() || "Klant",
      rating,
      text: text.trim(),
      date: new Date().toLocaleDateString("nl-NL", {
        day: "numeric",
        month: "long",
        year: "numeric"
      })
    };

    setReviews([newReview, ...reviews]);
    setName("");
    setRole("");
    setRating(5);
    setText("");
    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  const avgRating = (
    reviews.reduce((acc, r) => acc + r.rating, 0) / (reviews.length || 1)
  ).toFixed(1);

  return (
    <div data-webild-section="testimonials" id="testimonials">
      <section aria-label="Beoordelingen en reviews" className="py-20">
        <div className="flex flex-col gap-12 w-content-width mx-auto">
          <div className="flex flex-col items-center gap-3 text-center">
            <div className="px-3 py-1 text-sm card rounded w-fit">
              <p>Klantbeoordelingen</p>
            </div>

            <TextAnimation
              text="Wat klanten zeggen"
              variant="slide-up"
              gradientText={true}
              tag="h2"
              className="text-5xl md:text-6xl font-semibold leading-tight"
            />

            <div className="flex items-center gap-2 mt-1">
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    className="size-5 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <span className="text-foreground font-semibold">{avgRating} / 5</span>
              <span className="text-accent text-sm">({reviews.length} beoordelingen)</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Ervaringen van andere ondernemers
              </h3>

              {reviews.map((rev) => (
                <ScrollReveal key={rev.id} variant="fade-blur" className="card p-6 rounded space-y-3">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div>
                      <h4 className="font-semibold text-foreground text-lg">{rev.name}</h4>
                      <p className="text-sm text-accent">{rev.role}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <Star
                            key={i}
                            className={`size-4 ${
                              i <= rev.rating
                                ? "fill-amber-400 text-amber-400"
                                : "fill-transparent text-neutral-600"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-accent">{rev.date}</span>
                    </div>
                  </div>
                  <p className="text-foreground/90 leading-relaxed">{rev.text}</p>
                </ScrollReveal>
              ))}
            </div>

            <div className="lg:col-span-5 card p-6 md:p-8 rounded sticky top-24">
              <h3 className="text-xl font-semibold text-foreground mb-1">
                Laat een review achter
              </h3>
              <p className="text-sm text-accent mb-6">
                Deel uw ervaring met Visser Digitaal. Uw beoordeling is direct zichtbaar op de website.
              </p>

              {submitted && (
                <div className="mb-6 p-4 rounded bg-emerald-950/60 border border-emerald-500/30 text-emerald-200 flex items-center gap-3 text-sm">
                  <CheckCircle className="size-5 text-emerald-400 shrink-0" />
                  <span>Bedankt voor uw review! Deze is direct toegevoegd.</span>
                </div>
              )}

              {error && (
                <div className="mb-4 p-3 rounded bg-red-950/60 border border-red-500/30 text-red-200 text-sm">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Uw naam <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="bijv. Jan de Vries"
                    className="w-full px-4 py-2.5 rounded bg-background border border-neutral-800 text-foreground placeholder:text-neutral-500 focus:outline-none focus:border-primary-cta"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Bedrijf of functie
                  </label>
                  <input
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="bijv. Ondernemer Eelde"
                    className="w-full px-4 py-2.5 rounded bg-background border border-neutral-800 text-foreground placeholder:text-neutral-500 focus:outline-none focus:border-primary-cta"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Beoordeling
                  </label>
                  <div className="flex items-center gap-1 py-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="p-1 focus:outline-none transition-transform hover:scale-110"
                      >
                        <Star
                          className={`size-6 ${
                            star <= (hoverRating || rating)
                              ? "fill-amber-400 text-amber-400"
                              : "fill-transparent text-neutral-600"
                          }`}
                        />
                      </button>
                    ))}
                    <span className="ml-2 text-sm text-accent">
                      {rating} van 5 sterren
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Uw review <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Schrijf hier uw ervaring met Visser Digitaal..."
                    className="w-full px-4 py-2.5 rounded bg-background border border-neutral-800 text-foreground placeholder:text-neutral-500 focus:outline-none focus:border-primary-cta resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="primary-button flex items-center justify-center gap-2 py-3 px-6 rounded font-semibold transition-all mt-2 cursor-pointer"
                >
                  <Send className="size-4" />
                  <span>Review versturen</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}