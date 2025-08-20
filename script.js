// Inicializa o Stripe com a chave pública do arquivo config.js
const stripe = Stripe(STRIPE_PUBLIC_KEY);

// Função para redirecionar ao checkout do Stripe
async function checkout(priceId) {
    try {
        // Faz uma requisição ao servidor para criar uma sessão de checkout
        const response = await fetch('https://your-server-endpoint/create-checkout-session', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                priceId: priceId,
            }),
        });

        const session = await response.json();

        // Redireciona para o checkout do Stripe
        const result = await stripe.redirectToCheckout({
            sessionId: session.id,
        });

        if (result.error) {
            console.error(result.error.message);
            alert('Erro ao redirecionar para o checkout: ' + result.error.message);
        }
    } catch (error) {
        console.error('Erro:', error);
        alert('Ocorreu um erro. Tente novamente.');
    }
}