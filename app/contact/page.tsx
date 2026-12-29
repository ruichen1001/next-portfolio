
'use client';


import { useState } from 'react';
import type { FormEvent } from 'react';

import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { fadeIn, staggerContainer } from '@/lib/motion';

// const FORM_ENDPOINT =
//   'https://formspree.io/f/xaejvvev';

export default function ContactPage() {const [sending, setSending] = useState(false);
const [status, setStatus] = useState('');
const [success, setSuccess] = useState(false);

const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  const form = e.currentTarget;

  setSending(true);
  setStatus('');
  setSuccess(false);

  try {
    const formData = new FormData(form);

    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(
        Object.fromEntries(formData.entries())
      ),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Something went wrong.');
    }

    setSuccess(true);
    setStatus(data.message);
    form.reset();

  } catch (error) {
    setStatus(
      error instanceof Error
        ? error.message
        : 'Failed to send your message.'
    );

  } finally {
    setSending(false);
  }
};

  return (
    <div className="py-16 md:py-24">
      <div className="container">
        <motion.div
          variants={staggerContainer()}
          initial="hidden"
          animate="show"
          className="max-w-4xl mx-auto"
        >
          <motion.div
            variants={fadeIn('down', 0.2)}
            className="text-center mb-12"
          >
            <h1 className="text-4xl font-bold mb-4">
              Get in Touch
            </h1>

            <p className="text-lg text-muted-foreground">
              Have a question or want to work together? Feel free to reach out!
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            <motion.div variants={fadeIn('right', 0.3)}>
              <Card className="card-gradient h-full">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-semibold mb-6">
                    Contact Information
                  </h2>

                  <div className="space-y-4">
                    <div className="flex items-center">
                      <Phone className="h-5 w-5 text-primary mr-3" />
                      <p className="text-muted-foreground">
                        +1 234 567 890
                      </p>
                    </div>

                    <div className="flex items-center">
                      <Mail className="h-5 w-5 text-primary mr-3" />
                      <p className="text-muted-foreground">
                        contact@example.com
                      </p>
                    </div>

                    <div className="flex items-center">
                      <MapPin className="h-5 w-5 text-primary mr-3" />
                      <p className="text-muted-foreground">
                        City, Country
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeIn('left', 0.3)}>
              <form
				onSubmit={handleSubmit}
				className="space-y-4"
			>
                <Input
                  placeholder="Your Name"
                  name="name"
                  required
                />

                <Input
                  type="email"
                  placeholder="Your Email"
                  name="email"
                  required
                />

                <Input
                  placeholder="Subject"
                  name="subject"
                  required
                />

                <Textarea
                  placeholder="Your Message"
                  name="message"
                  required
                  className="min-h-[150px]"
                />

                <Button
                  type="submit"
                  disabled={sending}
                  className="w-full"
                >
                  {sending ? 'Sending...' : 'Send Message'}

                  {!sending && (
                    <Send className="ml-2 h-4 w-4" />
                  )}
                </Button>

                {status && (
                  <p
                    role="status"
                    aria-live="polite"
                    className={
                      success
                        ? 'text-green-600 text-sm'
                        : 'text-red-500 text-sm'
                    }
                  >
                    {status}
                  </p>
                )}
              </form>
            </motion.div>

          </div>
        </motion.div>
      </div>
    </div>
  );
}
