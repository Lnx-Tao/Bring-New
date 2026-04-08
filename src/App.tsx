import React, { useState } from 'react';
import { Coins, Fish, Gift, TreePine, Ticket, Share2, UserPlus, Calendar, Settings, ChevronRight } from 'lucide-react';

type Role = 'unselected' | 'active' | 'new';

interface RewardState {
  blueCoins: number;
  driedFish: number;
  giftPacks: number;
  wood: number;
  vouchers: number;
}

interface BoundNewPlayer {
  id: string;
  name: string;
  loginDays: number;
  claimedRewards: {
    day3: boolean;
    day5: boolean;
    day7: boolean;
  };
}

interface ActivePlayerState {
  inviteCode: string;
  hasShared: boolean;
  shareRewardClaimed: boolean;
  boundPlayers: BoundNewPlayer[];
  bindRewardsClaimed: {
    first: boolean;
    second: boolean;
    third: boolean;
  };
}

interface NewPlayerState {
  boundActivePlayerCode: string | null;
  bindRewardClaimed: boolean;
  loginDays: number;
  claimedRewards: {
    day3: boolean;
    day5: boolean;
    day7: boolean;
  };
}

const RewardCard = ({ title, icon, rewardName, canClaim, isClaimed, onClaim }: any) => (
  <div className={`border rounded-xl p-4 flex flex-col items-center text-center transition-all ${isClaimed ? 'bg-slate-50 border-slate-200 opacity-70' : canClaim ? 'bg-amber-50 border-amber-200 shadow-sm' : 'bg-white border-slate-100'}`}>
    <div className="text-sm font-bold text-slate-600 mb-2">{title}</div>
    <div className="bg-white p-3 rounded-full shadow-sm mb-2">
      {icon}
    </div>
    <div className="text-sm font-medium text-slate-700 mb-4">{rewardName}</div>
    <button
      onClick={onClaim}
      disabled={!canClaim && !isClaimed}
      className={`w-full py-1.5 rounded text-sm font-medium transition-colors ${
        isClaimed ? 'bg-slate-200 text-slate-500 cursor-not-allowed' :
        canClaim ? 'bg-amber-500 hover:bg-amber-600 text-white shadow-sm' :
        'bg-slate-100 text-slate-400 cursor-not-allowed'
      }`}
    >
      {isClaimed ? '已领取' : canClaim ? '领取' : '未达成'}
    </button>
  </div>
);

const MiniRewardCard = ({ day, icon, rewardName, canClaim, isClaimed, onClaim }: any) => (
  <div className={`border rounded-lg p-2 flex flex-col items-center text-center ${isClaimed ? 'bg-slate-100 border-slate-200 opacity-70' : canClaim ? 'bg-amber-50 border-amber-200' : 'bg-white border-slate-100'}`}>
    <div className="text-xs font-bold text-slate-500 mb-1">{day}天</div>
    <div className="mb-1">{icon}</div>
    <div className="text-xs text-slate-600 mb-2">{rewardName}</div>
    <button
      onClick={onClaim}
      disabled={!canClaim && !isClaimed}
      className={`w-full py-1 rounded text-xs font-medium ${
        isClaimed ? 'bg-slate-200 text-slate-500 cursor-not-allowed' :
        canClaim ? 'bg-amber-500 hover:bg-amber-600 text-white' :
        'bg-slate-100 text-slate-400 cursor-not-allowed'
      }`}
    >
      {isClaimed ? '已领' : canClaim ? '领取' : '未达'}
    </button>
  </div>
);

export default function App() {
  const [role, setRole] = useState<Role>('unselected');
  const [inventory, setInventory] = useState<RewardState>({
    blueCoins: 0,
    driedFish: 0,
    giftPacks: 0,
    wood: 0,
    vouchers: 0,
  });

  const [activeState, setActiveState] = useState<ActivePlayerState>({
    inviteCode: 'ACT888',
    hasShared: false,
    shareRewardClaimed: false,
    boundPlayers: [],
    bindRewardsClaimed: { first: false, second: false, third: false }
  });

  const [newState, setNewState] = useState<NewPlayerState>({
    boundActivePlayerCode: null,
    bindRewardClaimed: false,
    loginDays: 1,
    claimedRewards: { day3: false, day5: false, day7: false }
  });

  const resetEvent = () => {
    setRole('unselected');
    setInventory({ blueCoins: 0, driedFish: 0, giftPacks: 0, wood: 0, vouchers: 0 });
    setActiveState({
      inviteCode: 'ACT888',
      hasShared: false,
      shareRewardClaimed: false,
      boundPlayers: [],
      bindRewardsClaimed: { first: false, second: false, third: false }
    });
    setNewState({
      boundActivePlayerCode: null,
      bindRewardClaimed: false,
      loginDays: 1,
      claimedRewards: { day3: false, day5: false, day7: false }
    });
  };

  const claimActiveShareReward = () => {
    if (activeState.hasShared && !activeState.shareRewardClaimed) {
      setInventory(prev => ({ ...prev, blueCoins: prev.blueCoins + 1 }));
      setActiveState(prev => ({ ...prev, shareRewardClaimed: true }));
    }
  };

  const claimActiveBindReward = (level: 'first' | 'second' | 'third') => {
    if (activeState.bindRewardsClaimed[level]) return;
    
    const count = activeState.boundPlayers.length;
    if (level === 'first' && count >= 1) {
      setInventory(prev => ({ ...prev, driedFish: prev.driedFish + 1 }));
      setActiveState(prev => ({ ...prev, bindRewardsClaimed: { ...prev.bindRewardsClaimed, first: true } }));
    } else if (level === 'second' && count >= 2) {
      setInventory(prev => ({ ...prev, blueCoins: prev.blueCoins + 1 }));
      setActiveState(prev => ({ ...prev, bindRewardsClaimed: { ...prev.bindRewardsClaimed, second: true } }));
    } else if (level === 'third' && count >= 3) {
      setInventory(prev => ({ ...prev, giftPacks: prev.giftPacks + 1 }));
      setActiveState(prev => ({ ...prev, bindRewardsClaimed: { ...prev.bindRewardsClaimed, third: true } }));
    }
  };

  const claimActivePlayerLoginReward = (playerId: string, day: 3 | 5 | 7) => {
    const playerIndex = activeState.boundPlayers.findIndex(p => p.id === playerId);
    if (playerIndex === -1) return;
    const player = activeState.boundPlayers[playerIndex];
    
    if (day === 3 && player.loginDays >= 3 && !player.claimedRewards.day3) {
      setInventory(prev => ({ ...prev, blueCoins: prev.blueCoins + 1 }));
      updateBoundPlayerReward(playerId, 'day3');
    } else if (day === 5 && player.loginDays >= 5 && !player.claimedRewards.day5) {
      setInventory(prev => ({ ...prev, wood: prev.wood + 1 }));
      updateBoundPlayerReward(playerId, 'day5');
    } else if (day === 7 && player.loginDays >= 7 && !player.claimedRewards.day7) {
      setInventory(prev => ({ ...prev, vouchers: prev.vouchers + 1 }));
      updateBoundPlayerReward(playerId, 'day7');
    }
  };

  const updateBoundPlayerReward = (playerId: string, dayKey: 'day3' | 'day5' | 'day7') => {
    setActiveState(prev => ({
      ...prev,
      boundPlayers: prev.boundPlayers.map(p => 
        p.id === playerId ? { ...p, claimedRewards: { ...p.claimedRewards, [dayKey]: true } } : p
      )
    }));
  };

  const claimNewBindReward = () => {
    if (newState.boundActivePlayerCode && !newState.bindRewardClaimed) {
      setInventory(prev => ({ ...prev, driedFish: prev.driedFish + 1 }));
      setNewState(prev => ({ ...prev, bindRewardClaimed: true }));
    }
  };

  const claimNewLoginReward = (day: 3 | 5 | 7) => {
    if (!newState.boundActivePlayerCode) return;

    if (day === 3 && newState.loginDays >= 3 && !newState.claimedRewards.day3) {
      setInventory(prev => ({ ...prev, vouchers: prev.vouchers + 1 }));
      setNewState(prev => ({ ...prev, claimedRewards: { ...prev.claimedRewards, day3: true } }));
    } else if (day === 5 && newState.loginDays >= 5 && !newState.claimedRewards.day5) {
      setInventory(prev => ({ ...prev, blueCoins: prev.blueCoins + 1 }));
      setNewState(prev => ({ ...prev, claimedRewards: { ...prev.claimedRewards, day5: true } }));
    } else if (day === 7 && newState.loginDays >= 7 && !newState.claimedRewards.day7) {
      setInventory(prev => ({ ...prev, driedFish: prev.driedFish + 1 }));
      setNewState(prev => ({ ...prev, claimedRewards: { ...prev.claimedRewards, day7: true } }));
    }
  };

  const renderActivePlayerView = () => (
    <div className="space-y-6">
      <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <Share2 className="w-5 h-5 text-blue-500" /> 分享邀请码
        </h2>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-blue-50 p-4 rounded-xl">
          <div>
            <p className="text-sm text-blue-800 font-medium mb-1">我的邀请码: <span className="text-xl font-black tracking-wider">{activeState.inviteCode}</span></p>
            <p className="text-xs text-blue-600">首次分享可获得 1 个蓝币</p>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => {
                if (!activeState.hasShared) {
                  setActiveState(prev => ({ ...prev, hasShared: true }));
                }
              }}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors whitespace-nowrap shadow-sm"
            >
              分享邀请码
            </button>
            <button 
              onClick={claimActiveShareReward}
              disabled={!activeState.hasShared || activeState.shareRewardClaimed}
              className={`px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${
                activeState.shareRewardClaimed 
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                  : activeState.hasShared
                    ? 'bg-amber-500 hover:bg-amber-600 text-white shadow-sm'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              {activeState.shareRewardClaimed ? '已领取' : '领取奖励'}
            </button>
          </div>
        </div>
      </section>

      <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-emerald-500" /> 邀请新玩家
          </h2>
          <span className="text-sm font-medium text-slate-500">已邀请 {activeState.boundPlayers.length}/3</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <RewardCard 
            title="邀请 1 名" 
            icon={<Fish className="w-8 h-8 text-orange-500" />} 
            rewardName="小鱼干 x1"
            canClaim={activeState.boundPlayers.length >= 1 && !activeState.bindRewardsClaimed.first}
            isClaimed={activeState.bindRewardsClaimed.first}
            onClaim={() => claimActiveBindReward('first')}
          />
          <RewardCard 
            title="邀请 2 名" 
            icon={<Coins className="w-8 h-8 text-blue-500" />} 
            rewardName="蓝币 x1"
            canClaim={activeState.boundPlayers.length >= 2 && !activeState.bindRewardsClaimed.second}
            isClaimed={activeState.bindRewardsClaimed.second}
            onClaim={() => claimActiveBindReward('second')}
          />
          <RewardCard 
            title="邀请 3 名" 
            icon={<Gift className="w-8 h-8 text-purple-500" />} 
            rewardName="礼包 x1"
            canClaim={activeState.boundPlayers.length >= 3 && !activeState.bindRewardsClaimed.third}
            isClaimed={activeState.bindRewardsClaimed.third}
            onClaim={() => claimActiveBindReward('third')}
          />
        </div>
      </section>

      <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-amber-500" /> 新玩家登录奖励
        </h2>
        {activeState.boundPlayers.length === 0 ? (
          <div className="text-center py-8 text-slate-400 bg-slate-50 rounded-xl border border-dashed border-slate-200">
            暂无绑定的新玩家，快去邀请吧！
          </div>
        ) : (
          <div className="space-y-4">
            {activeState.boundPlayers.map(player => (
              <div key={player.id} className="border border-slate-100 rounded-xl p-4 bg-slate-50">
                <div className="flex justify-between items-center mb-3">
                  <span className="font-bold text-slate-700">{player.name}</span>
                  <span className="text-sm text-slate-500 bg-white px-2 py-1 rounded shadow-sm">累计登录: <span className="font-bold text-amber-600">{player.loginDays}</span> 天</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <MiniRewardCard 
                    day={3} 
                    icon={<Coins className="w-5 h-5 text-blue-500" />} 
                    rewardName="蓝币"
                    canClaim={player.loginDays >= 3 && !player.claimedRewards.day3}
                    isClaimed={player.claimedRewards.day3}
                    onClaim={() => claimActivePlayerLoginReward(player.id, 3)}
                  />
                  <MiniRewardCard 
                    day={5} 
                    icon={<TreePine className="w-5 h-5 text-amber-700" />} 
                    rewardName="木材"
                    canClaim={player.loginDays >= 5 && !player.claimedRewards.day5}
                    isClaimed={player.claimedRewards.day5}
                    onClaim={() => claimActivePlayerLoginReward(player.id, 5)}
                  />
                  <MiniRewardCard 
                    day={7} 
                    icon={<Ticket className="w-5 h-5 text-green-500" />} 
                    rewardName="兑换券"
                    canClaim={player.loginDays >= 7 && !player.claimedRewards.day7}
                    isClaimed={player.claimedRewards.day7}
                    onClaim={() => claimActivePlayerLoginReward(player.id, 7)}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );

  const renderNewPlayerView = () => (
    <div className="space-y-6">
      <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <UserPlus className="w-5 h-5 text-blue-500" /> 绑定活跃玩家
        </h2>
        <div className="bg-blue-50 p-4 rounded-xl">
          {newState.boundActivePlayerCode ? (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="text-sm text-blue-800 font-medium mb-1">已绑定邀请码: <span className="text-lg font-bold">{newState.boundActivePlayerCode}</span></p>
                <p className="text-xs text-blue-600">绑定成功！</p>
              </div>
              <button 
                onClick={claimNewBindReward}
                disabled={newState.bindRewardClaimed}
                className={`px-4 py-2 rounded-lg font-medium transition-colors text-sm whitespace-nowrap ${
                  newState.bindRewardClaimed 
                    ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                    : 'bg-orange-500 hover:bg-orange-600 text-white shadow-sm'
                }`}
              >
                {newState.bindRewardClaimed ? '已领取小鱼干' : '领取绑定奖励(小鱼干)'}
              </button>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row gap-3">
              <input 
                type="text" 
                placeholder="请输入邀请码 (如: ACT888)" 
                className="flex-1 px-4 py-2 rounded-lg border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                id="inviteCodeInput"
              />
              <button 
                onClick={() => {
                  const input = document.getElementById('inviteCodeInput') as HTMLInputElement;
                  if (input.value.trim()) {
                    setNewState(prev => ({ ...prev, boundActivePlayerCode: input.value.trim() }));
                  }
                }}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors whitespace-nowrap"
              >
                确认绑定
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-amber-500" /> 累计登录奖励
          </h2>
          <div className="flex items-center gap-3">
            {!newState.boundActivePlayerCode && (
              <span className="text-xs text-red-500 font-medium">需先绑定邀请码才可领取</span>
            )}
            <span className="text-sm text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
              当前累计: <span className="font-bold text-amber-600">{newState.loginDays}</span> 天
            </span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <RewardCard 
            title="登录 3 天" 
            icon={<Ticket className="w-8 h-8 text-green-500" />} 
            rewardName="兑换券 x1"
            canClaim={newState.loginDays >= 3 && !newState.claimedRewards.day3 && !!newState.boundActivePlayerCode}
            isClaimed={newState.claimedRewards.day3}
            onClaim={() => claimNewLoginReward(3)}
          />
          <RewardCard 
            title="登录 5 天" 
            icon={<Coins className="w-8 h-8 text-blue-500" />} 
            rewardName="蓝币 x1"
            canClaim={newState.loginDays >= 5 && !newState.claimedRewards.day5 && !!newState.boundActivePlayerCode}
            isClaimed={newState.claimedRewards.day5}
            onClaim={() => claimNewLoginReward(5)}
          />
          <RewardCard 
            title="登录 7 天" 
            icon={<Fish className="w-8 h-8 text-orange-500" />} 
            rewardName="小鱼干 x1"
            canClaim={newState.loginDays >= 7 && !newState.claimedRewards.day7 && !!newState.boundActivePlayerCode}
            isClaimed={newState.claimedRewards.day7}
            onClaim={() => claimNewLoginReward(7)}
          />
        </div>
      </section>
    </div>
  );

  const renderActiveDebug = () => (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-4">
        <button 
          onClick={() => {
            if (activeState.boundPlayers.length < 3) {
              const newId = `player_${Date.now()}`;
              setActiveState(prev => ({
                ...prev,
                boundPlayers: [...prev.boundPlayers, {
                  id: newId,
                  name: `假新玩家 ${prev.boundPlayers.length + 1}`,
                  loginDays: 1,
                  claimedRewards: { day3: false, day5: false, day7: false }
                }]
              }));
            }
          }}
          disabled={activeState.boundPlayers.length >= 3}
          className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-white text-sm rounded border border-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          + 假绑定一个新玩家
        </button>
        <span className="text-xs text-slate-400">最多3个</span>
      </div>
      
      {activeState.boundPlayers.length > 0 && (
        <div className="space-y-2 max-h-32 overflow-y-auto pr-2 custom-scrollbar">
          {activeState.boundPlayers.map((player) => (
            <div key={player.id} className="flex items-center gap-3 bg-slate-900/50 p-2 rounded">
              <span className="text-sm text-slate-300 w-24 truncate">{player.name}</span>
              <span className="text-xs text-slate-400">登录天数:</span>
              <input 
                type="range" 
                min="1" max="7" 
                value={player.loginDays}
                onChange={(e) => {
                  const days = parseInt(e.target.value);
                  setActiveState(prev => ({
                    ...prev,
                    boundPlayers: prev.boundPlayers.map(p => p.id === player.id ? { ...p, loginDays: days } : p)
                  }));
                }}
                className="flex-1 h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
              <span className="text-sm font-mono text-amber-400 w-4">{player.loginDays}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderNewDebug = () => (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-4">
        <button 
          onClick={() => {
            if (!newState.boundActivePlayerCode) {
              setNewState(prev => ({ ...prev, boundActivePlayerCode: 'MOCK_ACT_888' }));
            }
          }}
          disabled={!!newState.boundActivePlayerCode}
          className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-white text-sm rounded border border-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          一键假绑定老玩家
        </button>
      </div>
      
      <div className="flex items-center gap-3 bg-slate-900/50 p-2 rounded mt-2">
        <span className="text-sm text-slate-300">我的登录天数:</span>
        <input 
          type="range" 
          min="1" max="7" 
          value={newState.loginDays}
          onChange={(e) => {
            const days = parseInt(e.target.value);
            setNewState(prev => ({ ...prev, loginDays: days }));
          }}
          className="flex-1 h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-500"
        />
        <span className="text-sm font-mono text-amber-400 w-4">{newState.loginDays}</span>
      </div>
    </div>
  );

  if (role === 'unselected') {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
          <h1 className="text-2xl font-bold text-center mb-6 text-slate-800">拉回流活动 Demo</h1>
          <p className="text-slate-500 text-center mb-8">请选择您的身份以体验不同功能</p>
          <div className="space-y-4">
            <button 
              onClick={() => setRole('active')}
              className="w-full py-4 px-6 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-colors flex items-center justify-between"
            >
              <span className="flex items-center gap-3"><UserPlus /> 活跃玩家 (邀请者)</span>
              <ChevronRight />
            </button>
            <button 
              onClick={() => setRole('new')}
              className="w-full py-4 px-6 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-medium transition-colors flex items-center justify-between"
            >
              <span className="flex items-center gap-3"><Calendar /> 新玩家 (被邀请者)</span>
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-40">
      <header className="sticky top-0 z-10 bg-white border-b border-slate-200 shadow-sm px-4 py-3 flex flex-wrap gap-4 justify-center items-center">
        <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-full">
          <Coins className="w-5 h-5 text-blue-500" />
          <span className="font-bold text-slate-700">{inventory.blueCoins}</span>
        </div>
        <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-full">
          <Fish className="w-5 h-5 text-orange-500" />
          <span className="font-bold text-slate-700">{inventory.driedFish}</span>
        </div>
        <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-full">
          <Gift className="w-5 h-5 text-purple-500" />
          <span className="font-bold text-slate-700">{inventory.giftPacks}</span>
        </div>
        <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-full">
          <TreePine className="w-5 h-5 text-amber-700" />
          <span className="font-bold text-slate-700">{inventory.wood}</span>
        </div>
        <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-full">
          <Ticket className="w-5 h-5 text-green-500" />
          <span className="font-bold text-slate-700">{inventory.vouchers}</span>
        </div>
        <button 
          onClick={resetEvent}
          className="ml-auto text-sm text-slate-500 hover:text-slate-800 underline"
        >
          重置活动
        </button>
      </header>

      <main className="max-w-3xl mx-auto p-4 mt-4">
        {role === 'active' ? renderActivePlayerView() : renderNewPlayerView()}
      </main>

      <div className="fixed bottom-0 left-0 right-0 bg-slate-800 text-slate-200 p-4 shadow-lg border-t border-slate-700 z-50">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-2 mb-3 text-slate-400 font-medium">
            <Settings className="w-4 h-4" />
            <span>调试工具 (Debug Tools)</span>
          </div>
          {role === 'active' ? renderActiveDebug() : renderNewDebug()}
        </div>
      </div>
    </div>
  );
}
