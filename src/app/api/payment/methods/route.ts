import { NextResponse } from 'next/server';
import { paymentProcessorFactory } from '@/lib/payment';

export async function GET() {
  try {
    const processors = paymentProcessorFactory.getAllProcessors();

    const methods = processors.map((processor) => ({
      id: processor.methodId,
      displayName: processor.displayName,
      supportedCurrencies: processor.supportedCurrencies,
    }));

    return NextResponse.json({
      success: true,
      data: { methods },
      timestamp: Date.now(),
    });
  } catch (error) {
    console.error('Payment methods error:', error);

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch payment methods',
        timestamp: Date.now(),
      },
      { status: 500 }
    );
  }
}
