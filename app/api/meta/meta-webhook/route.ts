import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url)
    const mode = searchParams.get('hub.mode')
    const token = searchParams.get('hub.verify_token')
    const challenge = searchParams.get('hub.challenge')

    if (mode === 'subscribe' && token === process.env.WEBHOOK_VERIFY_TOKEN) {
        return new NextResponse(challenge, { status: 200 })
    }
    return new NextResponse('Forbidden', { status: 403 })
}

export async function POST(req: NextRequest) {
    try {
        const body = await req.json()
        console.log('📥 Webhook received:', JSON.stringify(body, null, 2))

        const change = body?.entry?.[0]?.changes?.[0]
        if (change?.field !== 'leadgen') {
            return NextResponse.json({ received: true, skipped: true })
        }

        const leadValue = change.value
        console.log('📋 Lead data:', JSON.stringify(leadValue, null, 2))

        return NextResponse.json({
            received: true,
            leadId: leadValue?.leadgen_id || 'unknown'
        })
    } catch (error) {
        console.error('❌ Webhook error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}