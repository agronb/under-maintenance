import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Wrench, Clock, AlertCircle, ArrowLeft, Mail, Phone } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

const Maintenance = () => {
  const [countdown, setCountdown] = useState({
    hours: 2,
    minutes: 30,
    seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* Back Button */}
        <div className="mb-8">
          <Link to="/">
            <Button variant="ghost" className="hover:bg-white/50 transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>

        {/* Main Card */}
        <Card className="border-2 shadow-2xl bg-white/80 backdrop-blur-sm">
          <CardContent className="p-12">
            {/* Icon */}
            <div className="flex justify-center mb-8">
              <div className="relative">
                <div className="w-24 h-24 bg-amber-100 rounded-full flex items-center justify-center">
                  <Wrench className="w-12 h-12 text-amber-600" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center animate-pulse">
                  <AlertCircle className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>

            {/* Title */}
            <div className="text-center mb-8">
              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                Site Under Maintenance
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed">
                We're currently performing scheduled maintenance to improve our services.
                <br />
                We'll be back online shortly.
              </p>
            </div>

            {/* Countdown Timer */}
            <div className="bg-gradient-to-r from-slate-50 to-blue-50 rounded-xl p-8 mb-8">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-blue-600" />
                <span className="text-slate-700 font-medium">Estimated Time Remaining</span>
              </div>
              <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
                <div className="text-center">
                  <div className="bg-white rounded-lg p-4 shadow-sm border-2 border-slate-200">
                    <div className="text-4xl font-bold text-blue-600">
                      {String(countdown.hours).padStart(2, '0')}
                    </div>
                    <div className="text-sm text-slate-600 mt-1">Hours</div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-lg p-4 shadow-sm border-2 border-slate-200">
                    <div className="text-4xl font-bold text-blue-600">
                      {String(countdown.minutes).padStart(2, '0')}
                    </div>
                    <div className="text-sm text-slate-600 mt-1">Minutes</div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-lg p-4 shadow-sm border-2 border-slate-200">
                    <div className="text-4xl font-bold text-blue-600">
                      {String(countdown.seconds).padStart(2, '0')}
                    </div>
                    <div className="text-sm text-slate-600 mt-1">Seconds</div>
                  </div>
                </div>
              </div>
            </div>

            {/* What's Happening */}
            <div className="bg-slate-50 rounded-xl p-6 mb-8">
              <h3 className="text-lg font-bold text-slate-900 mb-3">What we're working on:</h3>
              <ul className="space-y-2 text-slate-600">
                <li className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>System upgrades for improved performance</span>
                </li>
                <li className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Security enhancements and updates</span>
                </li>
                <li className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Database optimization</span>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="border-t border-slate-200 pt-8">
              <p className="text-center text-slate-600 mb-6">
                Need urgent assistance? Contact our support team:
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="tel:0800 791 00" className="flex items-center justify-center gap-2 text-blue-600 hover:text-blue-700 transition-colors">
                  <Phone className="w-5 h-5" />
                  <span className="font-medium">0800 791 00 (Toll Free)</span>
                </a>
                <a href="mailto:info@kesco-energy.com" className="flex items-center justify-center gap-2 text-blue-600 hover:text-blue-700 transition-colors">
                  <Mail className="w-5 h-5" />
                  <span className="font-medium">info@kesco-energy.com</span>
                </a>
              </div>
              <div className="text-center mt-4">
                <p className="text-sm text-slate-600">Emergency Line: <a href="tel:1999" className="text-blue-600 font-bold">#1999</a></p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-8">
              <div className="bg-slate-200 rounded-full h-2 overflow-hidden">
                <div className="bg-blue-600 h-full rounded-full animate-pulse" style={{ width: '60%' }}></div>
              </div>
              <p className="text-center text-sm text-slate-500 mt-2">Maintenance Progress: 60%</p>
            </div>
          </CardContent>
        </Card>

        {/* Footer Note */}
        <div className="text-center mt-8 text-slate-600">
          <p className="text-sm">
            Thank you for your patience. We appreciate your understanding.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Maintenance;