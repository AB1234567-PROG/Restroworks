import { NextResponse } from 'next/server';
import { getPayloadClient } from '../../../lib/getPayLoadClient';

export async function POST(request: Request) {
  const payload = await getPayloadClient();
  const formData = await request.formData();

  try {
    const submission = await payload.create({
      collection: 'contact-submissions', // Matches formBuilderPlugin submission collection
      data: Object.fromEntries(formData),
    });

    return NextResponse.json({ success: true, message: 'Submission received!' });
  } catch (error) {
    console.error('Form submission error:', error);
    return NextResponse.json({ success: false, message: 'Failed to submit form' }, { status: 500 });
  }
}