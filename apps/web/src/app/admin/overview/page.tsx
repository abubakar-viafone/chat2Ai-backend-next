'use client';

import { useEffect, useState } from 'react';
import ProtectedLayout from '@/components/ProtectedLayout';
import { adminApi } from '@/lib/api';

export default function AdminOverviewPage() {
  const [overview, setOverview] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOverview = async () => {
      try {
        const data = await adminApi.getOverview();
        setOverview(data);
      } catch (error) {
        console.error('Failed to fetch overview:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOverview();
  }, []);

  if (loading) {
    return (
      <ProtectedLayout>
        <div className="text-center py-12">Loading...</div>
      </ProtectedLayout>
    );
  }

  const stats = [
    {
      name: 'Total Organizations',
      value: overview?.totalOrganizations || 0,
      icon: '🏢',
      color: 'bg-blue-500',
    },
    {
      name: 'Active Agents',
      value: overview?.totalAgents || 0,
      icon: '👥',
      color: 'bg-green-500',
    },
    {
      name: 'Conversations Today',
      value: overview?.conversationsToday || 0,
      icon: '💬',
      color: 'bg-purple-500',
    },
    {
      name: 'AI Acceptance Rate',
      value: `${overview?.aiAcceptanceRate || 0}%`,
      icon: '🤖',
      color: 'bg-indigo-500',
    },
    {
      name: 'Avg Response Time',
      value: `${overview?.avgResponseTime || 0}s`,
      icon: '⚡',
      color: 'bg-yellow-500',
    },
    {
      name: 'Active Conversations',
      value: overview?.activeConversations || 0,
      icon: '🔥',
      color: 'bg-red-500',
    },
  ];

  return (
    <ProtectedLayout>
      <div>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Overview</h1>
          <p className="text-gray-600 mt-2">
            Monitor system performance and key metrics
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.name}
              className="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">
                    {stat.name}
                  </p>
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`${stat.color} text-white rounded-full w-12 h-12 flex items-center justify-center text-2xl`}>
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            System Status
          </h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">API Status</span>
              <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                ✓ Operational
              </span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Database</span>
              <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                ✓ Connected
              </span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-gray-600">Authentication</span>
              <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                ✓ Active
              </span>
            </div>
          </div>
        </div>
      </div>
    </ProtectedLayout>
  );
}
