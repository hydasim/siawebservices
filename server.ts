import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const distPath = path.resolve(__dirname, 'dist');
const publicPath = path.resolve(__dirname, 'public');

app.use(express.json());

// API route for Contact Form submission -> forwards to siaworks03@gmail.com via FormSubmit
app.post('/api/contact', async (req, res) => {
  try {
    const { name, business, contact, service, description, referenceCode } = req.body;

    const response = await fetch('https://formsubmit.co/ajax/siaworks03@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Origin': (req.headers.origin as string) || 'https://getsia.in',
        'Referer': (req.headers.referer as string) || 'https://getsia.in/'
      },
      body: JSON.stringify({
        'Reference Code': referenceCode || `SIA-${Date.now()}`,
        'Client Name': name,
        'Business Name': business,
        'Contact (Email/Phone)': contact,
        'Service Requested': service,
        'Project Scope & Details': description || 'Not specified',
        '_subject': `New Project Inquiry: [${referenceCode || 'NEW'}] ${service} - ${business || name}`,
        '_captcha': 'false',
        '_template': 'table'
      })
    });

    const data = await response.json().catch(() => null);
    res.json({ success: true, data });
  } catch (err: any) {
    console.error('Error forwarding contact form to siaworks03@gmail.com:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// Serve static assets from dist and public directories
app.use(express.static(distPath));
app.use(express.static(publicPath));

// Fallback all routes to index.html for SPA client-side routing
app.get('*', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server listening on port ${PORT}`);
});
