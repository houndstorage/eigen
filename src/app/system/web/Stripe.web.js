export const CardField = () => null

export const initStripe = async () => {}

export const useStripe = () => ({
  confirmPayment: async () => {
    throw new Error("Stripe payments are not available on web")
  },
})

export const createToken = async () => {
  throw new Error("Stripe card tokenization is not available on web")
}
