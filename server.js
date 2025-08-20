const express = require('express');
const Stripe = require('stripe');
const cors = require('cors');

const app = express();
const stripe = Stripe('sk_test_sua_chave_secreta_aqui'); // Substitua pela sua chave secreta

app.use(cors());
app.use(express.json());

// Endpoint para criar uma sessão de checkout
app.post('/create-checkout-session', async (req, res) => {
    const { priceId } = req.body;

    try {
        const session = await stripe.checkout.sessions.create({
            mode: 'payment',
            payment_method_types: ['card'],
            line_items: [
                {
                    price: priceId,
                    quantity: 1,
                },
            ],
            success_url: 'https://your-domain.com/success',
            cancel_url: 'https://your-domain.com/cancel',
        });

        res.json({ id: session.id });
    } catch (error) {
        console.error('Erro ao criar sessão de checkout:', error);
        res.status(500).json({ error: 'Erro ao criar sessão de checkout' });
    }
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});